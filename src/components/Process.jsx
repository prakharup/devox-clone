import React from "react";

export default function Process() {
  const steps = [
    {
      number: "01",
      title: "Audit & Discovery",
      desc: "We use AI to uncover technical debt, performance issues and security gaps."
    },
    {
      number: "02",
      title: "Business Analysis",
      desc: "Validate ideas quickly and sharpen market understanding."
    },
    {
      number: "03",
      title: "Project Management",
      desc: "Structured execution with continuous monitoring."
    }
  ];

  return (
    <section className="process-section">
      <div className="process-wrapper">
        
        {/* LEFT SIDE */}
        <div className="process-left">
          <h1>
            AI-Powered Team Productivity Full-Cycle Control.
            <br /> Human in the Loop.
          </h1>
        </div>

        {/* RIGHT SIDE */}
        <div className="process-right">
          {steps.map((step, i) => (
            <div key={i} className="process-item">
              <span className="big-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}