import { useEffect, useState } from "react";
import axios from "axios";
import "./About.css";

function About() {
  const [about, setAbout] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [imageUrl, setImageUrl] = useState(null);

  const API_BASE = "http://elias-portfolio-drupal10-app.lndo.site/jsonapi";
  const CONTENT_TYPE = "about";

  useEffect(() => {
    axios
      .get(`${API_BASE}/node/${CONTENT_TYPE}`)
      .then((res) => {
        const aboutPage = res.data.data.find(
          (node) => node.attributes.title.trim().toLowerCase() === "about"
        );

        if (aboutPage) {
          setAbout(aboutPage);

          const imgRel = aboutPage.relationships?.field_img?.data;
          if (imgRel?.id) {
            axios
              .get(`${API_BASE}/file/file/${imgRel.id}`)
              .then((imgRes) => {
                const uri = imgRes.data.data.attributes.uri.url;
                setImageUrl(
                  `http://elias-portfolio-drupal10-app.lndo.site${uri}`
                );
              })
              .catch((err) => console.error("Failed to load image:", err));
          }
        } else {
          setError("About page not found");
        }

        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to fetch About page");
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
  if (!about) return null;

  return (
    <div className="about-page-container">
      {/* Page Header */}
      <h1 className="page-header">{about.attributes.title}</h1>

      {/* Paragraph between header and card */}
      <p className="intro-paragraph">
        {" "}
        DESIGN | CODE | BUILD | DEBUG | DEPLOY{" "}
      </p>

      {/* Main card */}
      <div className="page-card">
        {imageUrl && (
          <div className="page-image">
            <img src={imageUrl} alt={about.attributes.title} />
          </div>
        )}

        <div
          className="page-body"
          dangerouslySetInnerHTML={{
            __html:
              about.attributes.body?.processed ||
              about.attributes.body?.value ||
              "",
          }}
        />
      </div>
    </div>
  );
}

export default About;
