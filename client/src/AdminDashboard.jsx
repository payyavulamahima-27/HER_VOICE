
import React from "react";

function AdminDashboard({ onLogout}) {
  const resources = [
    {
      title: "Know Your Rights",
      category: "Women's Rights"
    },
    {
      title: "Women Welfare Schemes",
      category: "Government Schemes"
    },
    {
      title: "Emergency Support",
      category: "Helplines"
    },
    {
      title: "Women Support Services",
      category: "Support Organizations"
    }
  ];

  return (
    <div className="section">
      <div className="section-heading">
        <h2>Admin Dashboard</h2>
        <p>Manage HER VOICE resources.</p>
      <button
  onClick={onLogout}
  className="logout-btn"
>
  Logout
</button>  
      </div>

      <h3>Total Resources: {resources.length}</h3>

      <button onClick={() => alert("Add Resource feature coming soon!")}>
  + Add New Resource
</button>

      <div className="resource-grid">
        {resources.map((item, index) => (
          <div className="resource-card" key={index}>
            <h3>{item.title}</h3>
            <p>{item.category}</p>
            <button onClick={() => alert("Edit feature coming soon!")}>
              Edit
            </button>
            <button onClick={() => alert("Delete feature coming soon!")}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminDashboard;
