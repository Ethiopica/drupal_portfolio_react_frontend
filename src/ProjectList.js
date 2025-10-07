import React, { useEffect, useState } from "react";
import axios from "axios";
import "./ProjectList.css";

export default function ProjectList() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_BASE = "http://elias-portfolio-drupal10-app.lndo.site/jsonapi";

  const contentTypes = [
    {
      type: "event_planner_app",
      imageField: "field_event_img",
      linkField: "field_live_link",
    },
    {
      type: "pancake_ordering_app",
      imageField: "field_pancake_image",
      linkField: "field_pancake_link",
    },
    {
      type: "hrapp", // ✅ Correct machine name
      imageField: "field_hr_img",
      linkField: "field_hrapp_link",
    },
    {
      type: "countries_nextjs",
      imageField: "field_countries",
      linkField: "field_countries_link",
    },
  ];

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        // Fetch all content types in parallel
        const allProjects = await Promise.all(
          contentTypes.map(async (ct) => {
            const res = await axios.get(`${API_BASE}/node/${ct.type}`);
            const nodes = res.data.data;

            const nodesWithImages = await Promise.all(
              nodes.map(async (node) => {
                let imageUrl = null;

                const imgRel = node.relationships?.[ct.imageField]?.data;
                if (imgRel?.id) {
                  try {
                    const fileRes = await axios.get(
                      `${API_BASE}/file/file/${imgRel.id}`
                    );
                    const uri = fileRes.data.data.attributes.uri.url;
                    imageUrl = `http://elias-portfolio-drupal10-app.lndo.site${uri}`;
                  } catch (err) {
                    console.warn("Failed to fetch image for node:", node.id);
                  }
                }

                // Link
                const projectLink =
                  node.attributes?.[ct.linkField]?.uri || null;

                return {
                  id: node.id,
                  title: node.attributes.title,
                  body:
                    node.attributes.body?.processed ||
                    node.attributes.body?.value ||
                    "",
                  imageUrl,
                  projectLink,
                };
              })
            );

            return nodesWithImages;
          })
        );

        setProjects(allProjects.flat());
      } catch (err) {
        console.error(err);
        setError("Failed to fetch projects");
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  if (loading) return <p>Loading…</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="project-grid">
      {projects.map((proj) => (
        <div key={proj.id} className="project-card">
          {proj.imageUrl && <img src={proj.imageUrl} alt={proj.title} />}
          <div className="content">
            <h2>{proj.title}</h2>
            <div
              className="description"
              dangerouslySetInnerHTML={{ __html: proj.body }}
            />
            {proj.projectLink && (
              <a
                href={proj.projectLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                View Project
              </a>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
