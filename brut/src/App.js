import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Listing from "./pages/Listing";
import AddLocation from "./pages/AddLocation";
import Booking from "./pages/Booking";
import Footer from "./components/Footer";
import AddLocationChoice from "./pages/AddLocationChoice";
import AddLocationColoc from "./pages/AddLocationColoc";
import AddLocationSansColoc from "./pages/AddLocationSansColoc";
import UserManagement from "./pages/UserManagement";
import LocalManagement from "./pages/LocalManagement";
import UtilisateurList from "./pages/UtilisateurList";
import LogementList from "./pages/LogementList";


function App() {
  return (
    <Router>
      <Navbar />
      <div className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/listing/:id" element={<Listing />} />
          <Route path="/booking/:id" element={<Booking />} />

<Route path="/login" element={<Login />} />
<Route path="/register" element={<Register />} />
<Route path="/add-location" element={<AddLocationChoice />} />
<Route path="/add-location-coloc" element={<AddLocationColoc />} />
<Route path="/add-location-sans-coloc" element={<AddLocationSansColoc />} />
	  
<Route path="/list-location" element={<LogementList />} />
<Route path="/list-user" element={<UtilisateurList />} />
<Route path="/users" element={<UserManagement />} />

<Route path="/locals" element={<LocalManagement />} />

        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;
