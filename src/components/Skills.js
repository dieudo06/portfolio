import React from "react";

function Skills() {
  const technicalSkills = [
    "Développement Web & Mobile",
    "Blockchain",
    "UI/UX Design",
    "Création de contenu & Community Management"
  ];

  const softSkills = [
    "Créativité",
    "Adaptabilité",
    "Discipline",
    "Esprit analytique"
  ];

  return (
    <section className="skills">
      <h2>Compétences</h2>
      
      <div className="skills-group">
        <h3>Techniques</h3>
        <div className="skills-list">
          {technicalSkills.map((skill, index) => (
            <span key={index} className="skill-pill tech">{skill}</span>
          ))}
        </div>
      </div>

      <div className="skills-group">
        <h3>Humaines</h3>
        <div className="skills-list">
          {softSkills.map((skill, index) => (
            <span key={index} className="skill-pill soft">{skill}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
