	import React from "react";
	import { Link } from "react-router-dom";
	import "../styles/navbar.css";
	
	function Navbar() {
	  return (
	    <nav className="navbar">
	      <h2>SuCasa</h2>
	      <div className="nav-links">

	<Link to="/login">Connexion</Link>
		<Link to="/register">Inscription</Link>

	      </div>
	    </nav>
	  );
	}
	
	export default Navbar;
