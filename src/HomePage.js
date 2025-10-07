import React, { useEffect, useState } from "react";
import "./HomePage.css";

const HomePage = () => {
  const [homeData, setHomeData] = useState(null);
  const [heroUrl, setHeroUrl] = useState(null);

  useEffect(() => {
    const fetchHomePage = async () => {
      try {
        // Fetch homepage with included hero image
        const res = await fetch(
          "http://elias-portfolio-drupal10-app.lndo.site/jsonapi/node/home_page?include=field_hero_img"
        );
        const data = await res.json();

        if (data.data && data.data.length > 0) {
          const node = data.data[0];
          setHomeData(node);

          // Handle hero image if it exists
          if (node.relationships.field_hero_img?.data && data.included) {
            const imgId = node.relationships.field_hero_img.data.id;
            const imgObj = data.included.find((item) => item.id === imgId);

            if (imgObj) {
              // JSON:API file URL (prepend base URL if relative)
              const url = imgObj.attributes.uri.url.startsWith("http")
                ? imgObj.attributes.uri.url
                : `http://elias-portfolio-drupal10-app.lndo.site${imgObj.attributes.uri.url}`;
              setHeroUrl(url);
            }
          }
        }
      } catch (error) {
        console.error("Error fetching homepage:", error);
      }
    };

    fetchHomePage();
  }, []);

  if (!homeData) return <p>Loading homepage...</p>;

  return (
    <div>
      <h1>{homeData.attributes.title}</h1>
      {heroUrl && (
        <img
          src={heroUrl}
          alt={homeData.relationships.field_hero_img?.data?.meta?.alt || "Hero"}
        />
      )}
      <div
        dangerouslySetInnerHTML={{
          __html: homeData.attributes.body?.processed || "",
        }}
      />
    </div>
  );
};

export default HomePage;
