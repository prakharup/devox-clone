import React from "react";

export default function Services() {
  const services = ["Web Dev", "AI", "Cloud", "Staff"];

  return (
    <section>
      <h2>Services</h2>
      <div className="grid">
        {services.map((s, i) => (
          <div key={i} className="card">{s}</div>
        ))}
      </div>
    </section>
  );
}
