'use client';

import { useState } from 'react';
import { Search, MapPin, Clock, Calendar, Ticket } from 'lucide-react';
import { getAllDistricts, getDistrictByName, District, TouristPlace, karnatakaDistricts } from '../data/karnataka-data';
import ImageWithFallback from '../components/ImageWithFallback';

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState<District | null>(null);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const allDistricts = getAllDistricts();
  
  const filteredDistricts = allDistricts.filter(district =>
    district.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDistrictSelect = (districtName: string) => {
    const district = getDistrictByName(districtName);
    if (district) {
      setSelectedDistrict(district);
      setSearchTerm(districtName);
      setShowSuggestions(false);
    }
  };

  const getDirections = (place: TouristPlace) => {
    const url = `https://www.google.com/maps/search/?api=1&query=${place.coordinates.lat},${place.coordinates.lng}`;
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <div className="bg-slate-50 text-gray-800 relative overflow-hidden">
        <div className="relative z-10 container mx-auto px-4 py-16">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-red-500 to-yellow-400 drop-shadow-3xl">
              Karnataka Tourism
              <span className="block text-3xl md:text-4xl font-normal mt-2 text-gray-600 drop-shadow-lg">
                One State, Many Worlds
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 mb-8 leading-relaxed">
              Explore diverse landscapes, rich heritage, and vibrant culture of Karnataka
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
              <div className="stats-card">
                <div className="text-2xl font-bold text-white">{karnatakaDistricts.length}</div>
                <div className="text-sm text-white/80">Districts</div>
              </div>
              <div className="stats-card">
                <div className="text-2xl font-bold text-white">{karnatakaDistricts.reduce((acc: number, d: any) => acc + d.famousPlaces.length, 0)}</div>
                <div className="text-sm text-white/80">Tourist Places</div>
              </div>
              <div className="stats-card">
                <div className="text-2xl font-bold text-white">UNESCO</div>
                <div className="text-sm text-white/80">Heritage Sites</div>
              </div>
              <div className="stats-card">
                <div className="text-2xl font-bold text-white">320+</div>
                <div className="text-sm text-white/80">Beaches</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12 max-w-7xl">
        {/* Search Section */}
        <div className="max-w-3xl mx-auto mb-12">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
              Discover Your Next Adventure
            </h2>
            <div className="search-modern rounded-xl p-2">
              <div className="relative">
                <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 text-gray-400 h-6 w-6" />
                <input
                  type="text"
                  placeholder="Search Karnataka districts... (e.g., Bengaluru, Mysuru, Hampi)"
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setShowSuggestions(true);
                  }}
                  onFocus={() => setShowSuggestions(true)}
                  className="w-full pl-14 pr-6 py-5 border-0 rounded-xl focus:ring-0 outline-none text-gray-700 placeholder-gray-400 text-lg"
                />
              </div>
            </div>

            {/* Suggestions Dropdown */}
            {showSuggestions && searchTerm && filteredDistricts.length > 0 && (
              <div className="absolute z-50 w-full max-w-3xl mt-2 bg-white rounded-xl shadow-2xl border border-gray-100 max-h-80 overflow-y-auto">
                <div className="p-2">
                  {filteredDistricts.map((district) => (
                    <button
                      key={district}
                      onClick={() => handleDistrictSelect(district)}
                      className="w-full text-left px-4 py-4 hover:bg-blue-50 transition-all duration-200 rounded-lg district-card mb-1"
                    >
                      <div className="flex items-center">
                        <MapPin className="h-5 w-5 text-blue-500 mr-3" />
                        <div>
                          <span className="text-gray-800 font-semibold">{district}</span>
                          <div className="text-xs text-gray-500 mt-1">Click to explore tourist places</div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Selected District Display */}
        {selectedDistrict && (
          <div className="mb-12">
            <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
              <div className="text-center">
                <h2 className="text-4xl font-bold text-gray-800 mb-4">
                  {selectedDistrict.name} District
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  Explore the amazing tourist destinations in {selectedDistrict.name}
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {selectedDistrict.famousPlaces.map((place) => (
                <div
                  key={place.id}
                  className="place-card card-elevated"
                >
                  {/* Image */}
                  <ImageWithFallback
                    placeName={place.name}
                    placeId={place.id}
                    category={place.category}
                    className="h-48"
                  />

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-gray-800 mb-3">
                      {place.name}
                    </h3>
                    <p className="text-gray-600 text-sm mb-6 leading-relaxed line-clamp-3">
                      {place.description}
                    </p>

                    {/* Information Grid */}
                    <div className="info-grid mb-6">
                      <div className="info-item">
                        <Calendar className="h-5 w-5 text-green-500 flex-shrink-0" />
                        <div>
                          <div className="text-xs text-gray-500">Best Time</div>
                          <div className="text-sm font-medium text-gray-700">{place.bestTimeToVisit}</div>
                        </div>
                      </div>
                      {place.timing && (
                        <div className="info-item">
                          <Clock className="h-5 w-5 text-blue-500 flex-shrink-0" />
                          <div>
                            <div className="text-xs text-gray-500">Timing</div>
                            <div className="text-sm font-medium text-gray-700">{place.timing}</div>
                          </div>
                        </div>
                      )}
                      {place.entryFee && (
                        <div className="info-item">
                          <Ticket className="h-5 w-5 text-purple-500 flex-shrink-0" />
                          <div>
                            <div className="text-xs text-gray-500">Entry Fee</div>
                            <div className="text-sm font-medium text-gray-700">{place.entryFee}</div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Direction Button */}
                    <button
                      onClick={() => getDirections(place)}
                      className="w-full btn-modern text-white font-semibold py-4 px-6 rounded-xl flex items-center justify-center text-lg relative z-10"
                    >
                      <MapPin className="h-5 w-5 mr-2" />
                      Get Directions
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* No Results */}
        {searchTerm && filteredDistricts.length === 0 && (
          <div className="text-center py-16">
            <div className="bg-white rounded-2xl shadow-xl p-12 max-w-md mx-auto">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                No Districts Found
              </h3>
              <p className="text-gray-600 mb-4">
                No districts found matching "{searchTerm}"
              </p>
              <p className="text-sm text-gray-500">
                Try searching for: Bengaluru, Mysuru, Hampi, Coorg, Chikmagalur, Gokarna
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
