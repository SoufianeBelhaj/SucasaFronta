	import React from "react";
	import { Link } from "react-router-dom";
	import "../styles/navbar.css";
	
	function LocNavbar() {
	  return (
	    <nav className="navbar">
	      <h2>SuCasa</h2>
	      <div className="nav-links">

		      	<Link to="/session-locataire">Acceuil</Link>
	      
	      	<Link to="/locresvs">Mes Réservations</Link>
	      
	      
	      	<Link to="/login">Déconnexion</Link>

	      </div>
	    </nav>
	  );
	}
	
	export default LocNavbar;
