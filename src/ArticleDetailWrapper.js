// ArticleDetailWrapper.js
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function ArticleDetailWrapper() {
  const { id } = useParams();
  const [article, setArticle] = useState(null);

  useEffect(() => {
    axios
      .get(
        `http://elias-portfolio-drupal10-app.lndo.site:8000/jsonapi/node/article/${id}`
      )
      .then((res) => setArticle(res.data.data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!article) return <p>Loading...</p>;

  return (
    <div className="page-card">
      <h1>{article.attributes.title}</h1>
      <div
        dangerouslySetInnerHTML={{ __html: article.attributes.body.value }}
      />
    </div>
  );
}

export default ArticleDetailWrapper;
