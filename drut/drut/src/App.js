import React, { useState } from 'react';
import { X, User, Users, Mail, Lock, MapPin, Menu, Calendar, Search, Heart, Star, Clock,} from "lucide-react";

const TouristGuidesApp = () => {
  const [showAuth, setShowAuth] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [user, setUser] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [searchQuery, setSearchQuery] = useState('Casablanca');

  const tours = [
    {
      id: 1,
      title: "Casablanca Full-Day Private Tour",
      guide: "Issam J.",
      rating: 5,
      reviews: 25,
      price: 620,
      duration: "6 hours",
      groupSize: "up to 6 people",
      description: "Join me on a private tour to skip the crowds and discover Casablanca's local culture with a fresh, insider perspective",
      image: "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?w=500&h=300&fit=crop"
    },
    {
      id: 2,
      title: "Discover all the sides of Casablanca on a Full day Tour",
      guide: "Abderrahim C.",
      rating: 4,
      reviews: 18,
      price: 735,
      duration: "6 hours",
      groupSize: "up to 6 people",
      description: "Let's explore the Old and New parts of the city",
      image: "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?w=500&h=300&fit=crop"
    },
    {
      id: 3,
      title: "Casablanca Half-Day Tour",
      guide: "Abdallah B.",
      rating: 5,
      reviews: 6,
      price: 462,
      duration: "4 hours",
      groupSize: "up to 6 people",
      description: "🚗 Luxury Ride, Big Sights & a Touch of Mint Tea",
      image: "https://images.unsplash.com/photo-1568322445389-f64ac2515020?w=500&h=300&fit=crop"
    },
    {
      id: 4,
      title: "Casablanca Full Day Tour",
      guide: "Mohamed R.",
      rating: 4.5,
      reviews: 24,
      price: 840,
      duration: "8 hours",
      groupSize: "up to 4 people",
      description: "Explore Casablanca and immerse in its cosmopolitan life!",
      image: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=500&h=300&fit=crop"
    }
  ];

  const toggleFavorite = (tourId) => {
    setFavorites(prev =>
        prev.includes(tourId)
            ? prev.filter(id => id !== tourId)
            : [...prev, tourId]
    );
  };

  const [authForm, setAuthForm] = useState({ name: '', email: '', password: '' });

  const handleAuth = () => {
    const name = authMode === 'signup' ? authForm.name : authForm.email.split('@')[0];
    setUser({ name, email: authForm.email });
    setShowAuth(false);
    setAuthForm({ name: '', email: '', password: '' });
  };

  const handleLogout = () => {
    setUser(null);
    setFavorites([]);
  };

  const AuthModal = () => (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg w-full max-w-md p-6 relative">
          <button
              onClick={() => setShowAuth(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
          >
            <X className="w-6 h-6" />
          </button>

          <h2 className="text-2xl font-bold mb-6">
            {authMode === 'login' ? 'Connexion' : 'Inscription'}
          </h2>

          <div className="space-y-4">
            {authMode === 'signup' && (
                <div>
                  <label className="block text-sm font-medium mb-2">Nom complet</label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                    <input
                        type="text"
                        value={authForm.name}
                        onChange={(e) => setAuthForm({...authForm, name: e.target.value})}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                        placeholder="Votre nom"
                    />
                  </div>
                </div>
            )}

            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <input
                    type="email"
                    value={authForm.email}
                    onChange={(e) => setAuthForm({...authForm, email: e.target.value})}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    placeholder="votre@email.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Mot de passe</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <input
                    type="password"
                    value={authForm.password}
                    onChange={(e) => setAuthForm({...authForm, password: e.target.value})}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    placeholder="••••••••"
                />
              </div>
            </div>

            <button
                onClick={handleAuth}
                className="w-full bg-teal-600 text-white py-3 rounded-lg font-medium hover:bg-teal-700 transition"
            >
              {authMode === 'login' ? 'Se connecter' : "S'inscrire"}
            </button>
          </div>

          <div className="mt-4 text-center">
            <button
                onClick={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')}
                className="text-teal-600 hover:text-teal-700"
            >
              {authMode === 'login'
                  ? "Pas de compte ? S'inscrire"
                  : 'Déjà un compte ? Se connecter'}
            </button>
          </div>
        </div>
      </div>
  );

  return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-blue-900 text-white">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-blue-900" />
                </div>
                <span className="text-xl font-bold">Let's Dive</span>
              </div>

              <nav className="hidden md:flex items-center gap-6">
                <a href="#" className="hover:text-teal-300">Explore</a>
                <a href="#" className="hover:text-teal-300">Shore excursions</a>
                <a href="#" className="hover:text-teal-300">Things to do</a>
              </nav>

              <div className="flex items-center gap-4">
                {user ? (
                    <div className="flex items-center gap-3">
                      <span className="hidden md:inline">Bonjour, {user.name}</span>
                      <button
                          onClick={handleLogout}
                          className="text-sm bg-white text-blue-900 px-4 py-2 rounded-lg hover:bg-gray-100"
                      >
                        Déconnexion
                      </button>
                    </div>
                ) : (
                    <button
                        onClick={() => {
                          setShowAuth(true);
                          setAuthMode('login');
                        }}
                        className="bg-teal-600 px-4 py-2 rounded-lg hover:bg-teal-700 transition"
                    >
                      Connexion
                    </button>
                )}
                <button className="md:hidden">
                  <Menu className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Search Bar */}
            <div className="mt-6 flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <MapPin className="absolute left-4 top-3 w-5 h-5 text-gray-400" />
                <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 rounded-lg text-gray-900"
                    placeholder="Casablanca"
                />
              </div>
              <div className="flex-1 relative">
                <Calendar className="absolute left-4 top-3 w-5 h-5 text-gray-400" />
                <input
                    type="text"
                    className="w-full pl-12 pr-4 py-3 rounded-lg text-gray-900"
                    placeholder="Select dates"
                />
              </div>
              <button className="bg-teal-600 px-8 py-3 rounded-lg hover:bg-teal-700 transition flex items-center justify-center gap-2">
                <Search className="w-5 h-5" />
                <span className="md:hidden">Rechercher</span>
              </button>
            </div>
          </div>
        </header>

        {/* Breadcrumb & Title */}
        <div className="bg-white border-b">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
              <a href="#" className="hover:text-teal-600">Home</a>
              <span>›</span>
              <a href="#" className="hover:text-teal-600">Tours</a>
              <span>›</span>
              <a href="#" className="hover:text-teal-600">Morocco</a>
              <span>›</span>
              <span className="text-gray-900">Casablanca</span>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Casablanca</h1>
                <p className="text-teal-600 italic">tours</p>
              </div>
              <a href="#" className="text-teal-600 hover:text-teal-700">
                Explore 104 tours
              </a>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white border-b sticky top-0 z-10">
          <div className="container mx-auto px-4 py-4">
            <div className="flex flex-wrap gap-3">
              <button className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-full">
                <span>=</span> Filters
              </button>
              <button className="px-4 py-2 border border-gray-300 rounded-full hover:border-teal-600">
                Interests ∨
              </button>
              <button className="px-4 py-2 border border-gray-300 rounded-full hover:border-teal-600">
                Transportation ∨
              </button>
              <button className="px-4 py-2 border border-gray-300 rounded-full hover:border-teal-600">
                Price range ∨
              </button>
            </div>
          </div>
        </div>

        {/* Tours Grid */}
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {tours.map(tour => (
                <div key={tour.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
                  <div className="relative">
                    <img
                        src={tour.image}
                        alt={tour.title}
                        className="w-full h-48 object-cover"
                    />
                    <button
                        onClick={() => user ? toggleFavorite(tour.id) : setShowAuth(true)}
                        className={`absolute top-3 right-3 p-2 rounded-full ${
                            favorites.includes(tour.id)
                                ? 'bg-red-500 text-white'
                                : 'bg-white text-gray-600'
                        } hover:scale-110 transition`}
                    >
                      <Heart className="w-5 h-5" fill={favorites.includes(tour.id) ? "currentColor" : "none"} />
                    </button>
                  </div>

                  <div className="p-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                      <MapPin className="w-4 h-4" />
                      <Clock className="w-4 h-4" />
                      <span>{tour.duration}</span>
                      <Users className="w-4 h-4 ml-2" />
                      <span>{tour.groupSize}</span>
                    </div>

                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
                      <div className="flex-1">
                        <h3 className="font-semibold">{tour.guide}</h3>
                        <div className="flex items-center gap-1">
                          <div className="flex">
                            {[...Array(5)].map((_, i) => (
                                <Star
                                    key={i}
                                    className="w-4 h-4 fill-yellow-400 text-yellow-400"
                                />
                            ))}
                          </div>
                          <span className="text-sm text-gray-600">({tour.reviews})</span>
                        </div>
                      </div>
                    </div>

                    <h2 className="font-bold text-lg mb-2 line-clamp-2">{tour.title}</h2>
                    <p className="text-sm text-gray-600 mb-4 line-clamp-2">{tour.description}</p>

                    <div className="border-t pt-3">
                      <div className="text-2xl font-bold text-gray-900">
                        ${tour.price} <span className="text-sm font-normal text-gray-600">(USD)</span>
                      </div>
                      <div className="text-xs text-gray-500">Includes all fees</div>
                    </div>
                  </div>
                </div>
            ))}
          </div>
        </div>

        {showAuth && <AuthModal />}
      </div>
  );
};

export default TouristGuidesApp;