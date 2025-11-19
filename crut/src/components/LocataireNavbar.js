	import React from "react";
	import { Link } from "react-router-dom";
	import "../styles/navbar.css";
	
	function Navbar() {
	  return (
	    <nav className="navbar">
	      <h2>SuCasa</h2>
	      <div className="nav-links">

		      	<Link to="/loc-sess">Acceuil</Link>
	      
	      	<Link to="/loc-resvs">Mes Réservations</Link>
	      
	      
	      	<Link to="/login">Déconnexion</Link>

	      </div>
	    </nav>
	  );
	}
	
	export default Navbar;
