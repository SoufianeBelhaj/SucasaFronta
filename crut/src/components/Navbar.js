	import React from "react";
	import { Link } from "react-router-dom";
	import "../styles/navbar.css";
	
	function Navbar() {
	  return (
	    <nav className="navbar">
	      <h2>SuCasa</h2>
	      <div className="nav-links">
		<Link to="/">Accueil</Link>
		<Link to="/add-location">Ajouter un logement</Link>
		<Link to="/list-location">Liste des logements</Link>
		<Link to="/list-user">Liste des utilisateurs</Link>
		<Link to="/register">Inscription</Link>
	<Link to="/login">Connexion</Link>
	      </div>
	    </nav>
	  );
	}
	
	export default Navbar;
