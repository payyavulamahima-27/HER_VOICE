
import React, { useState } from "react";

function Resources() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const resources = [
    {
      title: "Know Your Rights",
      category: "Women's Rights",
      description: "Learn about women's legal rights and free legal assistance.",
      link: "https://nalsa.gov.in/womens-assistance/",
      linkText: "Explore Women's Legal Rights"
    },
    {
      title: "National Commission for Women",
      category: "Women's Rights",
      description: "Access information and register complaints about women's rights.",
      link: "https://ncwapps.nic.in/",
      linkText: "Visit NCW Website"
    },
    {
      title: "Mission Shakti",
      category: "Government Schemes",
      description: "Explore government programmes for women's safety and empowerment.",
      link: "https://missionshakti.wcd.gov.in/",
      linkText: "Explore Government Schemes"
    },
    {
      title: "Women Welfare Schemes",
      category: "Government Schemes",
      description: "Learn about schemes provided by the Ministry of Women and Child Development.",
      link: "https://wcd.gov.in/offerings/schemes-and-services",
      linkText: "View Welfare Schemes"
    },
    {
      title: "Women Helpline",
      category: "Helplines",
      description: "Find information about the national Women Helpline.",
      link: "https://missionshakti.wcd.gov.in/",
      linkText: "Visit Helpline Website"
    },
    {
      title: "Emergency Support",
      category: "Helplines",
      description: "Find support services through One Stop Centres.",
      link: "https://www.wcd.gov.in/one-stop-centre-scheme",
      linkText: "Explore Support Services"
    },
    {
      title: "National Legal Services Authority",
      category: "Support Organizations",
      description: "Find information about free legal support and assistance.",
      link: "https://nalsa.gov.in/",
      linkText: "Visit NALSA Website"
    },
    {
      title: "Women Support Services",
      category: "Support Organizations",
      description: "Learn about support services for women in difficult situations.",
      link: "https://missionshakti.wcd.gov.in/",
      linkText: "Explore Support Organizations"
    }
  ];

  const filteredResources = resources.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <section className="section" id="resources">
      <div className="section-heading">
        <h2>Explore Resources</h2>
        <p>Search and discover useful information.</p>
      </div>

      <input
        type="text"
        placeholder="Search resources..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "12px",
          width: "100%",
          maxWidth: "400px",
          margin: "10px",
          borderRadius: "8px",
          border: "1px solid #ccc"
        }}
      />

      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
        style={{
          padding: "12px",
          margin: "10px",
          borderRadius: "8px",
          border: "1px solid #ccc"
        }}
      >
        <option value="All">All Categories</option>
        <option value="Women's Rights">Women's Rights</option>
        <option value="Government Schemes">Government Schemes</option>
        <option value="Helplines">Helplines</option>
        <option value="Support Organizations">Support Organizations</option>
      </select>

      <div className="resource-grid">
        {filteredResources.map((item, index) => (
          <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="resource-card"
            key={index}
            style={{
              textDecoration: "none",
              color: "inherit",
              display: "block",
              cursor: "pointer"
            }}
          >
            <p style={{ color: "#a34eae", fontWeight: "600" }}>
              {item.category}
            </p>

            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <p className="resource-link">Click to explore →</p>
          </a>
        ))}
      </div>

      {filteredResources.length === 0 && (
        <p style={{ textAlign: "center", margin: "20px" }}>
          No resources found. Try another search.
        </p>
      )}
    </section>
  );
}

export default Resources;
