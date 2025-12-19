	import React from "react";
	import { Link } from "react-router-dom";
	// import "../styles/navbar.css";

	function BailleurNavbar() {
	  return (
	    
	    <nav className="navbar">
	      <h2>SuCasa</h2>
	      <div className="nav-links">
	      
	      
	      	<Link to="/bail-sess">Acceuil</Link>
	      
	      	<Link to="/bail-resvs">Mes Réservations</Link>
	      
	      	<Link to="/bail-logs">Mes Logements</Link>
	      
	      	<Link to="/login">Déconnexion</Link>




	      </div>
	    </nav>
	  );
	}
	
	export default BailleurNavbar;
