import React, { useState } from "react";

function Categories() {
  const [selectedCategory, setSelectedCategory] = useState(null);

  const categories = [
    "Women's Rights",
    "Government Schemes",
    "Helplines",
    "Support Organizations"
  ];

  const resources = [
    {
      title: "Know Your Rights",
      category: "Women's Rights",
      description: "Learn about women's legal rights and protections.",
      link: "https://nalsa.gov.in/"
    },
    {
      title: "National Commission for Women",
      category: "Women's Rights",
      description: "Information and support for women's complaints.",
      link: "https://ncwapps.nic.in/"
    },
    {
      title: "Mission Shakti",
      category: "Government Schemes",
      description: "Government initiatives for women's safety and empowerment.",
      link: "https://missionshakti.wcd.gov.in/"
    },
    {
      title: "Women Welfare Schemes",
      category: "Government Schemes",
      description: "Explore government schemes for women.",
      link: "https://wcd.gov.in/"
    },
    {
      title: "Women Helpline",
      category: "Helplines",
      description: "Find support and helpline information.",
      link: "https://missionshakti.wcd.gov.in/"
    },
    {
      title: "Emergency Support",
      category: "Helplines",
      description: "Find emergency support services.",
      link: "https://www.spniwcd.wcd.gov.in/"
    },
    {
      title: "National Legal Services Authority",
      category: "Support Organizations",
      description: "Find legal aid and assistance.",
      link: "https://nalsa.gov.in/"
    },
    {
      title: "Women Support Services",
      category: "Support Organizations",
      description: "Explore women's support services.",
      link: "https://missionshakti.wcd.gov.in/"
    }
  ];

  const filteredResources = resources.filter(
    (resource) => resource.category === selectedCategory
  );

  return (
    <section className="section">
      <div className="section-heading">
        <h2>
          {selectedCategory ? selectedCategory : "Explore Categories"}
        </h2>
        <p>
          {selectedCategory
            ? "Explore helpful resources in this category."
            : "Choose a category to discover useful resources."}
        </p>
      </div>

      {!selectedCategory ? (
        <div className="resource-grid">
          {categories.map((category) => (
            <div
              className="resource-card"
              key={category}
              onClick={() => setSelectedCategory(category)}
              style={{ cursor: "pointer" }}
            >
              <h3>{category}</h3>
              <p>Explore resources →</p>
            </div>
          ))}
        </div>
      ) : (
        <>
          <button onClick={() => setSelectedCategory(null)}>
            ← Back to Categories
          </button>

          <div className="resource-grid">
            {filteredResources.map((resource) => (
              <div className="resource-card" key={resource.title}>
                <h3>{resource.title}</h3>
                <p>{resource.description}</p>
                <a
                  href={resource.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Resource →
                </a>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}

export default Categories;

