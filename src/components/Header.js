import React from "react";
import profile from "../assets/profile.jpg";

function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <img src={profile} alt="Amule Atanga Dieudonné" className="profile-img"/>
        <div className="header-text">
          <h1>Amule Atanga Dieudonné</h1>
          <h2>
            Développeur Web/Mobile | Chercheur en Blockchain | Co-fondateur — Merito Groupe | Ingénieur Informatique | Créateur de contenu
          </h2>
          <p>
            Ingénieur informatique et développeur web/mobile, passionné par le digital et l’entrepreneuriat. Je travaille sur la recherche et l’intégration de la technologie blockchain pour améliorer la sécurité et la transparence des systèmes. Co-fondateur de la Startup numérique Merit Group, je participe à la création de solutions technologiques adaptées aux réalités africaines. J’aime également créer du contenu pour inspirer et former les autres.
          </p>
        </div>
      </div>
    </header>
  );
}

export default Header;
