import React, { useState } from 'react';
import { Star, Clock, Users, Heart, MapPin, Car, Calendar } from 'lucide-react';

// Composant principal
function TouristGuidesSection() {
    const [guides, setGuides] = useState([
        {
            id_Guide_touristique: 1,
            Nom_Guide: "Issam J.",
            Prenom_Guide: "Issam",
            Num_Tel: "+212 6XX XXX XXX",
            avatar: "IJ",
            rating: 5,
            reviewCount: 25,
            activities: [
                {
                    id_Activite: 1,
                    description_Activite: "Casablanca Full-Day Private Tour",
                    details: "Join me on a private tour to skip the crowds and discover Casablanca's local culture with a fresh, insider perspective",
                    duration: "6 hours",
                    groupSize: "up to 6 people",
                    price: 620,
                    image: "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?w=400&h=300&fit=crop",
                    hasTransport: true
                }
            ]
        },
        {
            id_Guide_touristique: 2,
            Nom_Guide: "Abderrahim C.",
            Prenom_Guide: "Abderrahim",
            Num_Tel: "+212 6XX XXX XXX",
            avatar: "AC",
            rating: 4,
            reviewCount: 18,
            activities: [
                {
                    id_Activite: 2,
                    description_Activite: "Discover all the sides of Casablanca on a Full day Tour",
                    details: "Let's explore the Old and New parts of the city",
                    duration: "6 hours",
                    groupSize: "up to 6 people",
                    price: 735,
                    image: "https://images.unsplash.com/photo-1569930784237-6a6d6e370028?w=400&h=300&fit=crop",
                    hasTransport: true
                }
            ]
        },
        {
            id_Guide_touristique: 3,
            Nom_Guide: "Abdallah B.",
            Prenom_Guide: "Abdallah",
            Num_Tel: "+212 6XX XXX XXX",
            avatar: "AB",
            rating: 5,
            reviewCount: 6,
            activities: [
                {
                    id_Activite: 3,
                    description_Activite: "🚗 Casablanca Half-Day Tour",
                    details: "– Luxury Ride, Big Sights & a Touch of Mint Tea",
                    duration: "4 hours",
                    groupSize: "up to 6 people",
                    price: 462,
                    image: "https://images.unsplash.com/photo-1570026517541-066f9ae0ad8b?w=400&h=300&fit=crop",
                    hasTransport: true
                }
            ]
        },
        {
            id_Guide_touristique: 4,
            Nom_Guide: "Mohamed R.",
            Prenom_Guide: "Mohamed",
            Num_Tel: "+212 6XX XXX XXX",
            avatar: "MR",
            rating: 5,
            reviewCount: 24,
            activities: [
                {
                    id_Activite: 4,
                    description_Activite: "Casablanca Full Day Tour",
                    details: "Explore Casablanca and immerse in its cosmopolitan life!",
                    duration: "8 hours",
                    groupSize: "up to 4 people",
                    price: 840,
                    image: "https://images.unsplash.com/photo-1548013146-72479768bada?w=400&h=300&fit=crop",
                    hasTransport: true
                }
            ]
        }
    ]);

    const [favorites, setFavorites] = useState([]);

    const toggleFavorite = (activityId) => {
        setFavorites(prev =>
            prev.includes(activityId)
                ? prev.filter(id => id !== activityId)
                : [...prev, activityId]
        );
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-blue-900 text-white py-16 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="flex items-center gap-2 mb-4">
                        <MapPin className="w-6 h-6" />
                        <h1 className="text-4xl font-bold">Casablanca</h1>
                    </div>
                    <p className="text-xl text-blue-100">tours</p>
                    <p className="text-blue-200 mt-2">Explore 104 tours</p>
                </div>
            </div>

            {/* Filters */}
            <div className="bg-white border-b sticky top-0 z-10 shadow-sm">
                <div className="max-w-6xl mx-auto px-4 py-4">
                    <div className="flex gap-3 overflow-x-auto">
                        <button className="px-4 py-2 bg-teal-600 text-white rounded-lg flex items-center gap-2 whitespace-nowrap">
                            <span className="text-sm">☰</span> Filters
                        </button>
                        <button className="px-4 py-2 border border-gray-300 rounded-lg whitespace-nowrap hover:border-teal-600">
                            Interests ▼
                        </button>
                        <button className="px-4 py-2 border border-gray-300 rounded-lg whitespace-nowrap hover:border-teal-600">
                            Transportation ▼
                        </button>
                        <button className="px-4 py-2 border border-gray-300 rounded-lg whitespace-nowrap hover:border-teal-600">
                            Price range ▼
                        </button>
                    </div>
                </div>
            </div>

            {/* Tours Grid */}
            <div className="max-w-6xl mx-auto px-4 py-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {guides.map(guide =>
                        guide.activities.map(activity => (
                            <div key={activity.id_Activite} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
                                {/* Image */}
                                <div className="relative h-48">
                                    <img
                                        src={activity.image}
                                        alt={activity.description_Activite}
                                        className="w-full h-full object-cover"
                                    />
                                    <button
                                        onClick={() => toggleFavorite(activity.id_Activite)}
                                        className="absolute top-3 right-3 bg-white rounded-full p-2 hover:bg-gray-100 transition-colors"
                                    >
                                        <Heart
                                            className={`w-5 h-5 ${favorites.includes(activity.id_Activite) ? 'fill-red-500 text-red-500' : 'text-gray-600'}`}
                                        />
                                    </button>
                                </div>

                                {/* Content */}
                                <div className="p-4">
                                    {/* Tour Info */}
                                    <div className="flex items-center gap-3 text-sm text-gray-600 mb-3">
                                        {activity.hasTransport && (
                                            <div className="flex items-center gap-1">
                                                <Car className="w-4 h-4" />
                                            </div>
                                        )}
                                        <div className="flex items-center gap-1">
                                            <Clock className="w-4 h-4" />
                                            <span>{activity.duration}</span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Users className="w-4 h-4" />
                                            <span>{activity.groupSize}</span>
                                        </div>
                                    </div>

                                    {/* Guide Info */}
                                    <div className="flex items-center gap-3 mb-3">
                                        <div className="w-12 h-12 bg-gradient-to-br from-teal-400 to-teal-600 rounded-full flex items-center justify-center text-white font-semibold">
                                            {guide.avatar}
                                        </div>
                                        <div>
                                            <div className="font-semibold text-gray-900">
                                                {guide.Prenom_Guide} {guide.Nom_Guide.charAt(0)}.
                                            </div>
                                            <div className="flex items-center gap-1">
                                                {[...Array(5)].map((_, i) => (
                                                    <Star
                                                        key={i}
                                                        className={`w-4 h-4 ${i < guide.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                                                    />
                                                ))}
                                                <span className="text-sm text-gray-600 ml-1">({guide.reviewCount})</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Activity Title */}
                                    <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 min-h-[3rem]">
                                        {activity.description_Activite}
                                    </h3>

                                    {/* Description */}
                                    <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                                        {activity.details}
                                    </p>

                                    {/* Price */}
                                    <div className="flex items-end justify-between pt-3 border-t">
                                        <div>
                                            <div className="text-2xl font-bold text-gray-900">
                                                ${activity.price}
                                                <span className="text-sm text-gray-500"> (USD)</span>
                                            </div>
                                            <div className="text-xs text-gray-500">Includes all fees</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* Section pour les appartements */}
            <div className="max-w-6xl mx-auto px-4 py-12">
                <div className="border-t pt-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">
                        Places to Stay in Casablanca
                    </h2>
                    <div className="bg-white rounded-lg shadow-md p-8 text-center">
                        <Calendar className="w-16 h-16 text-teal-600 mx-auto mb-4" />
                        <p className="text-gray-600 mb-4">
                            Your apartment listings will appear here
                        </p>
                        <button className="px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors">
                            Browse Apartments
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default TouristGuidesSection;