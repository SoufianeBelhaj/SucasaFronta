import React from "react";
import "../styles/footer.css";

function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} SuCasa — Tous droits réservés.</p>
    </footer>
  );
}

export default Footer;
