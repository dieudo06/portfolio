import React from "react";

function Projects() {
  const projects = [
    {
      name: "Plateforme Blockchain pour transactions bancaires",
      description: "Solution innovante pour sécuriser et rendre transparentes les transactions internationales, visant à résoudre les faiblesses du réseau SWIFT.",
      role: "Développeur Web/Mobile & Chercheur Blockchain",
      technologies: "Blockchain, Smart Contracts, Web & Mobile Development",
    },
    {
      name: "ShopInKin",
      description: "Application mobile et web pour l’achat, la vente et la livraison d’articles sur l’ensemble de la RDC.",
      role: "Co-fondateur & Développeur",
      technologies: "Web & Mobile Development, Bases de données, UI/UX Design",
    },
    {
      name: "TamTam",
      description: "Application de diffusion publicitaire intégrée dans les transports en commun pour optimiser la visibilité des marques.",
      role: "Co-fondateur & Développeur",
      technologies: "Mobile & Web, Outils digitaux, Gestion de contenu",
    },
    {
      name: "Succès Inspiré",
      description: "Plateforme combinant application et chaîne YouTube, avec une communauté de plus de 10 000 abonnés, visant à inspirer, impacter et transformer des vies.",
      role: "Créateur de contenu & Développeur",
      technologies: "Web & Mobile Development, Production vidéo, Community Management",
    },
  ];

  return (
    <section className="projects">
      <h2>Projets / Réalisations</h2>
      {projects.map((project, index) => (
        <div key={index} className="project-card">
          <h3>{project.name}</h3>
          <p>{project.description}</p>
          <p><strong>Rôle :</strong> {project.role}</p>
          <p><strong>Technologies :</strong> {project.technologies}</p>
        </div>
      ))}
    </section>
  );
}

export default Projects;
