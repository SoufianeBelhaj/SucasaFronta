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
import LocalManagement from "./pages/LocalManagement";
import UtilisateurList from "./pages/UtilisateurList";
import LogementList from "./pages/LogementList";
import RegisterBailleur from "./pages/RegisterBailleur";
import RegisterLocataire from "./pages/RegisterLocataire";
import BailleurPage from "./pages/BailleurPage";
import SessionBailleur from "./pages/SessionBailleur";
import SessionLocataire from "./pages/SessionLocataire";

function App() {
    return (
        <Router>
           
            <div className="content">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/listing/:id" element={<Listing />} />
                    <Route path="/booking/:id" element={<Booking />} />

                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/add-location" element={<AddLocationChoice />} />
                    <Route path="/add-location-famille" element={<AddLocationFamille />} />
                    <Route path="/add-location-sans-coloc" element={<AddLocationSansColoc />} />

                    <Route path="/list-location" element={<LogementList />} />
                    <Route path="/list-user" element={<UtilisateurList />} />
                    <Route path="/users" element={<UserManagement />} />
                    <Route path="/bailleur" element={<BailleurPage />} />

                    <Route path="/locals" element={<LocalManagement />} />

                    <Route path="/register-bailleur" element={<RegisterBailleur />} />
                    <Route path="/register-locataire" element={<RegisterLocataire />} />
                           
                           <Route path="/session-bailleur" element={<SessionBailleur />} />
                           
                           <Route path="/session-locataire" element={<SessionLocataire />} />

                </Routes>
            </div>
            <Footer />
        </Router>
    );
}

export default App;