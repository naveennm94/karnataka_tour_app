'use client';

import { useState } from 'react';
import { MapPin } from 'lucide-react';

interface ImageWithFallbackProps {
  placeName: string;
  placeId: string;
  category: string;
  className?: string;
}

export default function ImageWithFallback({ placeName, placeId, category, className = "" }: ImageWithFallbackProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Simplified image URLs with better sources
  const getImageUrl = () => {
    // Create specific search terms for each place
    const searchTerms: { [key: string]: string } = {
      'lalbagh': 'lalbagh botanical garden bangalore',
      'bangalore-palace': 'bangalore palace bengaluru',
      'cubbon-park': 'cubbon park bangalore',
      'vidhana-soudha': 'vidhana soudha karnataka assembly',
      'mysore-palace': 'mysore palace ambavilas',
      'brindavan-gardens': 'brindavan gardens krishnarajasagara dam',
      'chamundi-hills': 'chamundi hills mysore temple',
      'virupaksha-temple': 'virupaksha temple hampi',
      'vijaya-vittala-temple': 'vittala temple stone chariot hampi',
      'lotus-mahal': 'lotus mahal hampi',
      'abbey-falls': 'abbey falls coorg waterfall',
      'dubare-elephant-camp': 'dubare elephant camp coorg',
      'talacauvery': 'talacauvery cauvery river origin',
      'mullayanagiri': 'mullayanagiri peak chikmagalur mountain',
      'baba-budangiri': 'baba budangiri chikmagalur hill',
      'coffee-museum': 'coffee museum chikmagalur',
      'om-beach': 'om beach gokarna',
      'mahabaleshwar-temple': 'mahabaleshwar temple gokarna shiva',
      'kudle-beach': 'kudle beach gokarna',
      'badami-cave-temples': 'badami cave temples karnataka',
      'bhoothanatha-temples': 'bhoothanatha temples badami',
      'gol-gumbaz': 'gol gumbaz bijapur dome',
      'ibrahim-rauza': 'ibrahim rauza bijapur tomb',
      'university-agricultural-sciences': 'university agricultural sciences dharwad campus',
      'sidharoodha-math': 'siddharoodha math dharwad ashram',
      'chandramouleshwara-temple': 'chandramouleshwara temple hubli chalukya',
      'nrupatunga-betta': 'nrupatunga betta hubli hill',
      'gulbarga-fort': 'gulbarga fort kalaburagi historical',
      'khwaja-bandanawaz-dargah': 'khwaja bande nawaz dargah gulbarga',
      'belgaum-fort': 'belgaum fort belagavi historical',
      'kapileshwar-temple': 'kapileshwar temple belagavi shiva',
      'panambur-beach': 'panambur beach mangalore coastal',
      'kadri-manjunatha-temple': 'kadri manjunatha temple mangalore',
      'st-marys-island': 'st marys island mangalore basalt rocks',
      'krishna-temple': 'udupi krishna temple pilgrimage',
      'malpe-beach': 'malpe beach udupi coastal',
      'chitradurga-fort': 'chitradurga fort historical monument',
      'chandravalli-caves': 'chandravalli caves prehistoric',
      'jog-falls': 'jog falls sharavathi river waterfall',
      'tyavarekoppa-lion-safari': 'tyavarekoppa lion safari shivamogga wildlife',
      'siddaganga-mutt': 'siddaganga mutt tumakuru ashram',
      'devarayanadurga': 'devarayanadurga tumakuru hill temple',
      'raichur-fort': 'raichur fort krishna river historical',
      'ekminar-mosque': 'ekminar mosque raichur islamic',
      'kumbara-gudda': 'kumbara gudda ballari hill rock paintings',
      'ballari-fort': 'ballari fort historical monument',
      'bidar-fort': 'bidar fort historical monument',
      'bahmani-tombs': 'bahmani tombs bidar islamic architecture',
      'krishnaraja-sagar-dam': 'krishnaraja sagar dam mandya cauvery',
      'ranganathittu-bird-sanctuary': 'ranganathittu bird sanctuary mandya',
      'belur-temple': 'belur temple hoysala architecture',
      'halebidu-temple': 'halebidu temple hoysala sculptures',
      'sharavanabelagola': 'sharavanabelagola jain statue monolithic',
      'dharmasthala': 'dharmasthala pilgrimage manjunatha temple',
      'kukke-subramanya': 'kukke subramanya temple western ghats',
      'yana-rocks': 'yana rocks western ghats trekking',
      'murudeshwar': 'murudeshwar shiva statue beach',
      'nandi-hills': 'nandi hills chikballapur sunrise fortress',
      'bhoga-nandeeshwara-temple': 'bhoga nandeeshwara temple chikballapur dravidian',
      'kolar-gold-fields': 'kolar gold fields mining colonial',
      'antharagange': 'antharagange kolar volcanic caves trekking',
      'bhimeshwari-temple': 'bhimeshwari temple chamarajanagar cauvery',
      'bandipur-national-park': 'bandipur national park tiger reserve wildlife'
    };

    const searchTerm = searchTerms[placeId] || `${placeName.toLowerCase()} karnataka tourism`;
    
    // Try multiple sources for reliability
    return [
      `https://source.unsplash.com/400x300/?${searchTerm}&auto=format&fit=crop&w=400&h=300`,
      `https://images.unsplash.com/photo-1600000000000000-c8a7f4d3d3d08?w=400&h=300&fit=crop&auto=format`,
      `https://picsum.photos/seed/${placeId}-${Date.now()}/400/300.jpg`
    ];
  };

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const imageUrls = getImageUrl();

  const handleImageError = () => {
    if (currentImageIndex < imageUrls.length - 1) {
      setCurrentImageIndex(currentImageIndex + 1);
    } else {
      setImageError(true);
    }
  };

  if (imageError) {
    // Fallback placeholder when all images fail
    return (
      <div className={`bg-gradient-to-br from-gray-100 to-gray-200 flex flex-col items-center justify-center ${className}`}>
        <MapPin className="h-16 w-16 text-gray-400 mb-3" />
        <div className="text-center px-4">
          <p className="text-gray-700 font-bold text-lg">{placeName}</p>
          <p className="text-gray-500 text-sm mt-1">{category}</p>
          <p className="text-gray-400 text-xs mt-2">Image unavailable</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative ${className} overflow-hidden`}>
      {/* Loading placeholder */}
      {!imageLoaded && (
        <div className="absolute inset-0 bg-gray-100 flex items-center justify-center z-10">
          <div className="text-gray-500 text-sm font-medium">Loading image...</div>
        </div>
      )}
      
      <img
        src={imageUrls[currentImageIndex]}
        alt={placeName}
        className={`w-full h-full object-cover transition-all duration-500 ${imageLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'}`}
        onLoad={() => setImageLoaded(true)}
        onError={handleImageError}
      />
      
      {/* Category badge */}
      <div className="absolute top-3 right-3 z-20">
        <span className="category-modern text-red-600 px-3 py-1 rounded-full text-xs font-bold">
          {category}
        </span>
      </div>
      
      {/* Image overlay effect */}
      <div className="image-modern"></div>
    </div>
  );
}
