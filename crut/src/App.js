import React from "react";
import TouristGuideSection from './components/TouristGuideSection';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Listing from "./pages/Listing";
import AddLocation from "./pages/AddLocation";
import Booking from "./pages/Booking";
import Footer from "./components/Footer";
import AddLocationChoice from "./pages/AddLocationChoice";
import AddLocationFamille from "./pages/AddLocationFamille";
import AddLocationSansColoc from "./pages/AddLocationSansColoc";
import UserManagement from "./pages/UserManagement";
import UtilisateurList from "./pages/UtilisateurList";
import RegisterBailleur from "./pages/RegisterBailleur";
import RegisterLocataire from "./pages/RegisterLocataire";

import BailleurSession from "./pages/BailleurSession";

import BailleurLogement from "./pages/BailleurLogement";

import BailleurReservation from "./pages/BailleurReservation";

import LocataireSession from "./pages/LocataireSession";

import LocataireReservation from "./pages/LocataireReservation";





function App() {
    return (
        <Router>
           
            <div className="content">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/listing/:id" element={<Listing />} />
                    <Route path="/booking/:id" element={<Booking />} />
	    
			
                    <Route path="/loc-sess" element={<LocataireSession/>} />
	    
                    <Route path="/loc-resvs" element={<LocataireReservation/>} />


                    <Route path="/bail-logs" element={<BailleurLogement />} />

                    <Route path="/bail-resvs" element={<BailleurReservation />} />


                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/add-location" element={<AddLocationChoice />} />
                    <Route path="/add-location-famille" element={<AddLocationFamille />} />
                    <Route path="/add-location-sans-coloc" element={<AddLocationSansColoc />} />

                    <Route path="/list-user" element={<UtilisateurList />} />
                    <Route path="/users" element={<UserManagement />} />


                    <Route path="/register-bailleur" element={<RegisterBailleur />} />
                    <Route path="/register-locataire" element={<RegisterLocataire />} />
                           
                           <Route path="/session-bailleur" element={<BailleurSession />} />
                           
                           <Route path="/session-locataire" element={<LocataireSession />} />

                </Routes>
            </div>
            <Footer />
        </Router>
    );
}

export default App;
