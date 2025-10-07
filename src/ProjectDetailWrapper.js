// ProjectDetailWrapper.js
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function ProjectDetailWrapper() {
  const { id } = useParams();
  const [project, setProject] = useState(null);

  useEffect(() => {
    axios
      .get(
        `http://elias-portfolio-drupal10-app.lndo.site:8000/jsonapi/node/project/${id}`
      )
      .then((res) => setProject(res.data.data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!project) return <p>Loading...</p>;

  return (
    <div className="page-card">
      <h1>{project.attributes.title}</h1>
      <div
        dangerouslySetInnerHTML={{ __html: project.attributes.body.value }}
      />
    </div>
  );
}

export default ProjectDetailWrapper;
