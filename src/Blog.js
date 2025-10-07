// Blog.js
import React, { useEffect, useState } from "react";
import "./Blog.css"; // isolated styles for blog page

export default function Blog() {
  const [blogs, setBlogs] = useState([]);
  const [included, setIncluded] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expandedPosts, setExpandedPosts] = useState({}); // Track expanded cards

  const API_BASE = "http://elias-portfolio-drupal10-app.lndo.site/jsonapi";

  // Fetch blog posts
  useEffect(() => {
    fetch(`${API_BASE}/node/blog_post`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch blog posts");
        return res.json();
      })
      .then((data) => {
        setBlogs(data.data || []);
        setIncluded(data.included || []);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Get image URL if exists
  const getImageUrl = (fileId) => {
    const file = included.find((item) => item.id === fileId);
    if (!file) return null;
    return `http://elias-portfolio-drupal10-app.lndo.site${file.attributes.uri.url}`;
  };

  // Toggle "Read More" state per blog
  const toggleExpand = (id) => {
    setExpandedPosts((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  if (loading) return <p className="blog-loading">Loading blog posts…</p>;
  if (error) return <p className="blog-error">Error loading Blog: {error}</p>;
  if (blogs.length === 0)
    return <p className="blog-empty">No blog posts found.</p>;

  return (
    <div className="blog-page">
      <h1 className="blog-title">
        Welcome to the latest Web development technologies news
      </h1>
      <div className="blog-list">
        {blogs.map((blog) => {
          const { attributes, relationships } = blog;
          const imageId = relationships?.field_blog_image?.data?.id;
          const imageUrl = imageId ? getImageUrl(imageId) : null;
          const isExpanded = expandedPosts[blog.id];

          return (
            <div key={blog.id} className="blog-card">
              {imageUrl && (
                <img
                  className="blog-image"
                  src={imageUrl}
                  alt={attributes.title}
                />
              )}
              <div className="blog-content">
                <h2 className="blog-post-title">{attributes.title}</h2>

                <div
                  className={`blog-body ${isExpanded ? "expanded" : ""}`}
                  dangerouslySetInnerHTML={{
                    __html:
                      attributes.body?.processed ||
                      attributes.body?.value ||
                      "No content available.",
                  }}
                />

                {/* Read More Button */}
                <button
                  className="read-more"
                  onClick={() => toggleExpand(blog.id)}
                >
                  {isExpanded ? "Show Less ↑" : "Read More →"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
