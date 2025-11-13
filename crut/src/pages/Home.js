import React, { useState } from "react";
import listingsData from "../data/listings";
import SearchBar from "../components/SearchBar";
import "../styles/home.css";
import Navbar from "../components/Navbar"; // fixed import path


function Home() {
    const [filtered, setFiltered] = useState(listingsData);

    const handleSearch = (query) => {
        setFiltered(
            listingsData.filter((l) =>
                l.title.toLowerCase().includes(query.toLowerCase())
            )
        );
    };

    return (
        <>
            <Navbar />
            
            <div className="home-container">
                <div className="home-header">
                    <h1>Découvrez des logements uniques</h1>
                    <p>Trouvez votre prochain séjour parmi nos meilleurs hébergements.</p>
                </div>

                <div className="search-bar-container">
                    <SearchBar onSearch={handleSearch} />
                </div>

                <div className="grid">
                    {filtered.map((listing) => (
                        <div className="card" key={listing.id}>
                            <img src={listing.image} alt={listing.title} />
                            <div className="card-content">
                                <h3>{listing.title}</h3>
                                <p>{listing.location}</p>
                                <p>
                                    <strong>{listing.price} €/nuit</strong>
                                </p>
                                <a href={`/listing/${listing.id}`}>Voir plus</a>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Optional: Add Tourist Guide Section */}

            </div>
        </>
    );
}

export default Home;
