// PageDetailWrapper.js
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function PageDetailWrapper() {
  const { id } = useParams();
  const [page, setPage] = useState(null);

  useEffect(() => {
    axios
      .get(
        `http://elias-portfolio-drupal10-app.lndo.site:8000/jsonapi/node/page/${id}`
      )
      .then((res) => setPage(res.data.data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!page) return <p>Loading...</p>;

  return (
    <div className="page-card">
      <h1>{page.attributes.title}</h1>
      <div dangerouslySetInnerHTML={{ __html: page.attributes.body.value }} />
    </div>
  );
}

export default PageDetailWrapper;
