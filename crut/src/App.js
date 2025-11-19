import React from "react";

import TouristGuideSection from './components/TouristGuideSection';

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";

import Register from "./pages/Register";
import Listing from "./pages/Listing";


import Booking from "./pages/Booking";
import Footer from "./components/Footer";









import BailleurRegister from "./pages/Bailleur/BailleurRegister";

import BailleurSession from "./pages/Bailleur/BailleurSession";

import BailleurLogement from "./pages/Bailleur/BailleurLogement";

import BailleurReservation from "./pages/Bailleur/BailleurReservation";


import LocataireRegister from "./pages/Locataire/LocataireRegister";

import LocataireSession from "./pages/Locataire/LocataireSession";

import LocataireReservation from "./pages/Locataire/LocataireReservation";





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
                    
		    <Route path="/loc-reg" element={<LocataireRegister />} />

                    
                       <Route path="/bail-reg" element={<BailleurRegister />} />

                       <Route path="/bail-logs" element={<BailleurLogement />} />

                       <Route path="/bail-resvs" element={<BailleurReservation />} />

                       <Route path="/bail-sess" element={<BailleurSession />} />
                           

		                    <Route path="/login" element={<Login />} />
		



		



                            <Route path="/register" element={<Register />} />


                    

                           

                           


                </Routes>
            </div>
            <Footer />
        </Router>
    );
}

export default App;
