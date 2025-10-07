import { useEffect, useState } from "react";
import "./Skill.css";

export default function Skills() {
  const [skillsList, setSkillsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeCategory, setActiveCategory] = useState(null);

  const API_BASE = "http://elias-portfolio-drupal10-app.lndo.site/jsonapi";

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const res = await fetch(
          `${API_BASE}/node/skill?include=field_image_,field_category`
        );
        if (!res.ok) throw new Error("Failed to fetch skills");

        const data = await res.json();

        const list = data.data.map((node) => {
          let imageUrl = "";
          let category = "";

          // Get image URL
          if (node.relationships?.field_image_?.data) {
            const imageId = node.relationships.field_image_.data.id;
            const imageNode = data.included?.find((inc) => inc.id === imageId);
            if (imageNode) {
              imageUrl = imageNode.attributes.uri.url;
              if (!imageUrl.startsWith("http")) {
                imageUrl = `http://elias-portfolio-drupal10-app.lndo.site${imageUrl}`;
              }
            }
          }

          // Get category name
          if (node.relationships?.field_category?.data) {
            const catId = node.relationships.field_category.data.id;
            const catNode = data.included?.find((inc) => inc.id === catId);
            if (catNode) category = catNode.attributes.name;
          }

          return {
            id: node.id,
            name: node.attributes.title,
            imgSrc: imageUrl,
            category,
          };
        });

        setSkillsList(list);

        // Set default active category
        const categories = Array.from(new Set(list.map((s) => s.category)));
        if (categories.length > 0) setActiveCategory(categories[0]);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchSkills();
  }, []);

  if (loading) return <p>Loading…</p>;
  if (error) return <p>Error loading skills: {error}</p>;
  if (skillsList.length === 0) return <p>No skills found.</p>;

  // Create structured categories with their skills
  const skillCategories = Array.from(
    skillsList.reduce((acc, skill) => {
      if (!acc.has(skill.category)) {
        acc.set(skill.category, {
          id: skill.category,
          name: skill.category,
          color: "#4caf50", // optional: assign colors dynamically
          icon: "💡", // optional: assign icons dynamically
          skills: [],
        });
      }
      acc.get(skill.category).skills.push(skill);
      return acc;
    }, new Map())
  ).map(([_, category]) => category);

  return (
    <section id="skills" className="skills-section">
      <div className="skills-header">
        <h2>My Skills & Expertise</h2>
        <p>Click a category to see my skills</p>
      </div>

      {/* Category Tabs */}
      <div className="categories-row">
        {skillCategories.map((category) => (
          <div
            key={category.id}
            className={`category-tab ${
              activeCategory === category.id ? "active" : ""
            }`}
            onClick={() => setActiveCategory(category.id)}
            style={{ borderColor: category.color }}
          >
            <span className="category-icon">{category.icon}</span>
            {category.name}
          </div>
        ))}
      </div>

      {/* Skills Slider */}
      <div className="skills-slider">
        {skillCategories.map((category) => {
          const isActive = activeCategory === category.id;
          return (
            <div
              key={category.id}
              className={`skills-panel ${isActive ? "active" : ""}`}
              style={{ ["--category-color"]: category.color }}
            >
              {category.skills.map((skill) => (
                <div key={skill.id} className="skill-item">
                  <div className="skill-image">
                    {skill.imgSrc ? (
                      <img
                        className="skill-img"
                        src={skill.imgSrc}
                        alt={`${skill.name} logo`}
                      />
                    ) : (
                      <span>{skill.name}</span>
                    )}
                  </div>
                  <h4>{skill.name}</h4>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </section>
  );
}
