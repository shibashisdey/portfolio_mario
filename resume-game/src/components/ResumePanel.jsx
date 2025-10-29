import React from "react";

// Props:
// - visible: boolean
// - sectionKey: string (one of: contact, summary, experience, education, skills, personal_projects, professional_projects)
// - data: the value for that section from resume.json
// - onClose: callback
export const ResumePanel = ({ visible, sectionKey, data, onClose, displayMode = "overlay" }) => {
  if (!visible || !sectionKey) return null;

  const renderSection = () => {
    const s = sectionKey;
    if (s === "contact") return (
      <div>
        <h3>Contact</h3>
        <p>{data.name}</p>
        <p>{data.email}</p>
        <p>{data.phone}</p>
        <p>{data.location}</p>
        <p>{data.linkedin}</p>
      </div>
    );

    if (s === "summary") return (
      <div>
        <h3>Summary</h3>
        <p>{data}</p>
      </div>
    );

    if (s === "experience") return (
      <div>
        <h3>Experience</h3>
        {data && data.map((job, i) => (
          <div key={i} style={{ marginBottom: 8 }}>
            <strong>{job.title} — {job.company}</strong>
            <div style={{ fontSize: 12 }}>{job.dates} {job.location ? ` — ${job.location}` : ''}</div>
            <ul>
              {job.bullets && job.bullets.map((b, j) => <li key={j}>{b}</li>)}
            </ul>
          </div>
        ))}
      </div>
    );

    if (s === "education") return (
      <div>
        <h3>Education</h3>
        {data && data.map((ed, i) => (
          <div key={i} style={{ marginBottom: 8 }}>
            <strong>{ed.school}</strong>
            <div>{ed.degree} {ed.gpa ? `— ${ed.gpa}` : ''}</div>
          </div>
        ))}
      </div>
    );

    if (s === "skills") return (
      <div>
        <h3>Skills</h3>
        <div>{Array.isArray(data) ? data.join(", ") : data}</div>
      </div>
    );

    if (s === "personal_projects") return (
      <div>
        <h3>Personal Projects</h3>
        {data && data.map((p, i) => (
          <div key={i} style={{ marginBottom: 8 }}>
            <strong>{p.title}</strong>
            <div style={{ fontSize: 12 }}>{p.tools}</div>
            <div>{p.description}</div>
          </div>
        ))}
      </div>
    );

    if (s === "professional_projects") return (
      <div>
        <h3>Professional Projects</h3>
        {data && data.map((p, i) => (
          <div key={i} style={{ marginBottom: 8 }}>
            <strong>{p.title}</strong>
            <div style={{ fontSize: 12 }}>{p.client_summary || ''}</div>
            <ul>
              {p.details && p.details.map((d, j) => <li key={j}>{d}</li>)}
            </ul>
          </div>
        ))}
      </div>
    );

    return null;
  };

  const title = sectionKey.replace(/_/g, ' ');

  if (displayMode === "bottom") {
    return (
      <div className="resume-bottom">
        <div className="resume-bottom-inner">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ margin: 0, textTransform: 'capitalize' }}>{title}</h3>
            <button onClick={onClose}>Close</button>
          </div>
          <div style={{ marginTop: 8 }}>
            {renderSection()}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="resume-overlay">
      <div className="resume-modal">
        <div className="resume-header">
          <h2 style={{ margin: 0, paddingRight: 16 }}>{title}</h2>
          <button onClick={onClose}>Close</button>
        </div>
        <div className="resume-body">
          {renderSection()}
        </div>
      </div>
    </div>
  );
};

export default ResumePanel;
