// ArticlesList.js
import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./App.css";

function ArticlesList() {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    axios
      .get(
        "http://elias-portfolio-drupal10-app.lndo.site:8000/jsonapi/node/article"
      )
      .then((res) => setArticles(res.data.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <h1>My Articles</h1>
      <div className="pages-grid">
        {articles.map((article) => (
          <Link
            key={article.id}
            to={`/article/${article.id}`}
            className="page-card"
          >
            <h2>{article.attributes.title}</h2>
            <div
              dangerouslySetInnerHTML={{
                __html: article.attributes.body.value,
              }}
            />
          </Link>
        ))}
      </div>
    </div>
  );
}

export default ArticlesList;
