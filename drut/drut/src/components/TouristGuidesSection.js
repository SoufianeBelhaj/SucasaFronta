import React, { useState } from 'react';
import { Search, MapPin, Calendar, Menu, ChevronDown } from 'lucide-react';

const TouristGuidesSection = () => {
    const [location, setLocation] = useState('Casablanca');
    const [dates, setDates] = useState('');

    const tours = [
        {
            id: 1,
            image: 'https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=400',
            duration: '6 hours',
            people: 'up to 6 people',
            guide: 'Issam J.',
            rating: 4.5,
            reviews: 25,
            title: 'Casablanca Full-Day Private Tour',
            description: "Join me on a private tour to skip the crowds and discover Casablanca's local culture with a fresh, insider perspective",
            price: 620
        },
        {
            id: 2,
            image: 'https://images.unsplash.com/photo-1539768942893-daf53e448371?w=400',
            duration: '6 hours',
            people: 'up to 6 people',
            guide: 'Abderrahim C.',
            rating: 4.8,
            reviews: 18,
            title: 'Discover all the sides of Casablanca on a Full day Tour',
            description: "Let's explore the Old and New parts of the city",
            price: 735
        },
        {
            id: 3,
            image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=400',
            duration: '4 hours',
            people: 'up to 6 people',
            guide: 'Abdallah B.',
            rating: 5.0,
            reviews: 6,
            title: 'Casablanca Half-Day Tour',
            description: '– Luxury Ride, Big Sights & a Touch of Mint Tea',
            price: 462
        },
        {
            id: 4,
            image: 'https://images.unsplash.com/photo-1548048026-5a1a941d93d3?w=400',
            duration: '8 hours',
            people: 'up to 4 people',
            guide: 'Mohamed R.',
            rating: 4.7,
            reviews: 24,
            title: 'Casablanca Full Day Tour',
            description: 'Explore Casablanca and immerse in its cosmopolitan life!',
            price: 840
        }
    ];

    return (
        <div className="min-h-screen bg-white">
            {/* Header */}
            <header className="bg-white border-b">
                <div className="max-w-7xl mx-auto px-4 py-4">
                    <div className="flex items-center justify-between mb-4">
                        <h1 className="text-2xl font-bold">Let's Dive</h1>
                        <button className="p-2">
                            <Menu className="w-6 h-6" />
                        </button>
                    </div>

                    <nav className="flex gap-6 text-blue-600 mb-4">
                        <a href="#" className="hover:underline">Explore</a>
                        <a href="#" className="hover:underline">Shore excursions</a>
                        <a href="#" className="hover:underline">Things to do</a>
                    </nav>

                    {/* Search Bar */}
                    <div className="flex gap-2 mb-4">
                        <button className="px-4 py-2 border rounded">Connexion</button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                        <div className="relative">
                            <MapPin className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                            <input
                                type="text"
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border rounded"
                                placeholder="Casablanca"
                            />
                        </div>
                        <div className="relative">
                            <Calendar className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                            <input
                                type="text"
                                value={dates}
                                onChange={(e) => setDates(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border rounded"
                                placeholder="Select dates"
                            />
                        </div>
                        <button className="bg-teal-600 text-white px-6 py-2 rounded hover:bg-teal-700 flex items-center justify-center gap-2">
                            <Search className="w-5 h-5" />
                            Rechercher
                        </button>
                    </div>
                </div>
            </header>

            {/* Breadcrumb */}
            <div className="max-w-7xl mx-auto px-4 py-4">
                <div className="text-sm text-gray-600">
                    <a href="#" className="text-blue-600">Home</a>
                    <span className="mx-2">›</span>
                    <a href="#" className="text-blue-600">Tours</a>
                    <span className="mx-2">›</span>
                    <a href="#" className="text-blue-600">Morocco</a>
                    <span className="mx-2">›</span>
                    <span>Casablanca</span>
                </div>
            </div>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 py-6">
                <h2 className="text-4xl font-bold mb-2">Casablanca</h2>
                <p className="text-gray-600 mb-6">tours</p>

                <div className="flex justify-between items-center mb-6">
                    <a href="#" className="text-blue-600 hover:underline">Explore 104 tours</a>
                </div>

                {/* Filters */}
                <div className="flex gap-2 mb-8 flex-wrap">
                    <button className="px-4 py-2 border rounded flex items-center gap-2">
                        = Filters
                    </button>
                    <button className="px-4 py-2 border rounded flex items-center gap-2">
                        Interests <ChevronDown className="w-4 h-4" />
                    </button>
                    <button className="px-4 py-2 border rounded flex items-center gap-2">
                        Transportation <ChevronDown className="w-4 h-4" />
                    </button>
                    <button className="px-4 py-2 border rounded flex items-center gap-2">
                        Price range <ChevronDown className="w-4 h-4" />
                    </button>
                </div>

                {/* Tours Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {tours.map((tour) => (
                        <div key={tour.id} className="border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition">
                            <img
                                src={tour.image}
                                alt={tour.title}
                                className="w-full h-48 object-cover"
                            />
                            <div className="p-4">
                                <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                                    <span>🚗 {tour.duration}</span>
                                    <span>| 👥 {tour.people}</span>
                                </div>

                                <div className="flex items-center gap-2 mb-3">
                                    <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
                                    <div>
                                        <p className="font-semibold text-sm">{tour.guide}</p>
                                        <div className="flex items-center gap-1">
                                            <span className="text-yellow-500">⭐</span>
                                            <span className="text-sm">{tour.rating} ({tour.reviews})</span>
                                        </div>
                                    </div>
                                    <button className="ml-auto">❤️</button>
                                </div>

                                <h3 className="font-semibold mb-2 line-clamp-2">{tour.title}</h3>
                                <p className="text-sm text-gray-600 mb-3 line-clamp-2">{tour.description}</p>

                                <div className="border-t pt-3">
                                    <p className="font-bold text-lg">${tour.price} (USD)</p>
                                    <p className="text-xs text-gray-500">Includes all fees</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
};
export default TouristGuidesSection