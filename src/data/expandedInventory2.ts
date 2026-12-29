import { PhotoshootLocation, ActivityListing } from '../types';

// ==========================================
// 120 INDEPENDENT PHOTOSHOOT LOCATIONS
// ==========================================
export function generate120PhotoshootLocations(): PhotoshootLocation[] {
  const categories: PhotoshootLocation['category'][] = [
    'Royal Palaces', 'Heritage Properties', 'Professional Studios', 
    'Artificial & Themed Sets', 'Gardens & Groves', 'Lakeside Locations', 
    'Beaches & Coastal', 'Luxury Resorts', 'Private Farmhouses', 
    'Desert Dunes', 'Mountain Backdrops', 'Adventure Spots'
  ];

  const cityDistributions = [
    { city: 'Ahmedabad', state: 'Gujarat', hubs: ['Adalaj Stepwell Precinct', 'Sarkhej Roza Courtyards', 'Sabarmati Riverfront Promenade', 'Bodakdev High-Fashion Studio', 'Polo Forest Green Sanctuary', 'Sanand Gated Farmhouse Estates', 'Science City Nature Park', 'GIFT City Waterfront Deck', 'Kankaria Lakefront Lakeview', 'Vastrapur Amphitheatre Lawns'] },
    { city: 'Udaipur', state: 'Rajasthan', hubs: ['City Palace Grand Marble Terraces', 'Lake Pichola Private Island Jetty', 'Ambrai Ghat Sunrise Archway', 'Sajjangarh Monsoon Palace Ridge', 'Chunda Palace Regal Arcades', 'Fateh Sagar Lake Promenade', 'Badi Lake Bahubali Hill Cliff', 'Ahar Cenotaphs Sandstone Domes', 'Jagmandir Island Palace Environs', 'Ranakpur Marble Pillars Precinct'] },
    { city: 'Jaipur', state: 'Rajasthan', hubs: ['Patrika Gate Grand Colorful Arches', 'Panna Meena Ka Kund Stepwell', 'Amer Fort Maota Lake Footpaths', 'Nahargarh Fort Panoramic Ramparts', 'Samode Palace Heritage Corridors', 'Jal Mahal Waterfront Viewpoint', 'Hawa Mahal Street Facade & Rooftop', 'Albert Hall Museum Pigeon Square', 'Galtaji Monkey Temple Cascades', 'Jaigarh Fort Watchtower Ridge'] },
    { city: 'Goa', state: 'Goa', hubs: ['Vagator Beach Cliffs & Secluded Cove', 'Fontainhas Latin Quarter Pastel Alleys', 'Morjim Sunset Beach Casuarina Grove', 'Chapora Fort Panoramic Ridge', 'Divar Island Quiet Countryside Ferry', 'Reis Magos Fort River Ramparts', 'Cabo de Rama Ocean Cliff Promontory', 'Dudhsagar Waterfall Jungle Foot', 'Ashwem Beach Sandbank & Rocks', 'St. Augustine Tower Ruins'] },
    { city: 'Mumbai', state: 'Maharashtra', hubs: ['Colaba Heritage Art Deco Streets', 'Gateway Marina Yacht Anchorage', 'Marine Drive Sunset Promenade', 'Bandra Bandstand Rocky Outcrop', 'Film City Indoor Themed Sets', 'Ballard Estate British Stone Arcades', 'Horniman Circle Colonial Gardens', 'Aksa Beach Golden Hour Shore', 'Kanheri Caves Ancient Basalt Carvings', 'Gorai Pagoda Golden Spire Grounds'] },
    { city: 'Delhi', state: 'Delhi NCR', hubs: ['Lodhi Gardens Mughal Tomb Arcades', 'Humayun Tomb Terraced Gardens', 'Hauz Khas Village Lake Bridge & Ruins', 'Sunder Nursery Marble Lotus Fountains', 'Agrasen Ki Baoli Deep Stepwell', 'Qutub Complex Carved Iron Pillar Grounds', 'Mehrauli Archaeological Park Trails', 'Champa Gali Bohemian Cobblestone Alley', 'Okhla Bird Sanctuary Marshland Deck', 'Safdarjung Tomb Sandstone Pavilions'] },
    { city: 'Manali', state: 'Himachal Pradesh', hubs: ['Solang Valley Snowline Meadows', 'Old Manali Apple Blossom Orchards', 'Jogini Waterfall Pine Forest Trail', 'Rohtang Pass Glacial Panorama', 'Naggar Castle Wooden Himalayan Balcony', 'Sissu Waterfall Alpine Valley Deck', 'Hampta Pass Glacier Stream Banks', 'Gulaba Wildflower Slopes', 'Kullu Beas River Rapid Bank', 'Vashisht Ancient Stone Springs'] },
    { city: 'Bengaluru', state: 'Karnataka', hubs: ['Bangalore Palace Tudor Turrets & Gardens', 'Nandi Hills Sunrise Cloud Deck', 'Grover Zampa Vineyard Grape Vines', 'Cubbon Park Bamboo & Mahogany Groves', 'Lalbagh Glass House Victorian Pavilion', 'Hebbal Lake Waterfront Woods', 'Hesaraghatta Grasslands Serengeti Vistas', 'Devanahalli Fort Sandstone Bastions', 'Pottery Town Earthy Artisan Streets', 'Tipu Sultan Summer Palace Teak Pillars'] },
    { city: 'Jodhpur', state: 'Rajasthan', hubs: ['Mehrangarh Fort Sandstone Walls', 'Blue City Narrow Indigo Alleys', 'Jaswant Thada White Marble Cenotaphs', 'Mandore Ancient Royal Gardens', 'Kaylana Lake Desert Water Oasis', 'Rao Jodha Desert Rock Park Trails', 'Umaid Bhawan Palace Outer Lawns', 'Toorji Ka Jhalra Carved Stepwell', 'Osian Golden Sand Dunes Camp', 'Balsamand Lake Heritage Palace Environs'] },
    { city: 'Kochi', state: 'Kerala', hubs: ['Fort Kochi Chinese Fishing Nets Shore', 'Kumarakom Backwaters Houseboat Waters', 'Mattancherry Spice Warehouse Alleys', 'Munnar Misty Tea Garden Terraces', 'Marari Beach Quiet Coconut Palm Shore', 'Hill Palace Museum Royal Courtyards', 'Bolgatty Palace Island Dutch Lawns', 'Vypin Island Lighthouse & Wavebreakers', 'Athirappilly Waterfall Forest Cascades', 'Vagamon Pine Forest Misty Slopes'] },
    { city: 'Surat', state: 'Gujarat', hubs: ['Dumas Coastal Black Sand Promenade', 'Dutch Gardens Historic Memorial Grounds', 'Vesu High-Fashion Studio Set Compound', 'Gopi Talav Heritage Amphitheatre', 'Sarthana Nature Park Lake Trails'] },
    { city: 'Dubai', state: 'UAE', hubs: ['Dubai Marina Promenade & Skyline Pier', 'Al Qudra Desert Sunset Dune Lakes', 'Burj Khalifa Lake & Opera Boardwalk', 'Miracle Garden Floral Castles', 'Madinat Jumeirah Lagoon & Burj Al Arab Deck'] }
  ];

  const locations: PhotoshootLocation[] = [];
  let idCounter = 1;

  cityDistributions.forEach((cityObj) => {
    cityObj.hubs.forEach((hubName, hubIndex) => {
      const category = categories[(idCounter + hubIndex) % categories.length];
      const hourly = 2000 + ((idCounter * 700) % 8000);
      const fullDay = hourly * 6.5;

      locations.push({
        id: `loc-exp-${idCounter}`,
        name: hubName,
        category: category,
        city: cityObj.city,
        state: cityObj.state,
        address: `${hubName}, ${cityObj.city}, ${cityObj.state}`,
        mapCoordinates: `${(20 + (idCounter % 8)).toFixed(4)}° N, ${(72 + (idCounter % 6)).toFixed(4)}° E`,
        hourlyPrice: Math.round(hourly / 100) * 100,
        fullDayPrice: Math.round(fullDay / 500) * 500,
        rating: Number((4.82 + ((idCounter % 18) * 0.01)).toFixed(2)),
        reviewCount: 30 + (idCounter * 4) % 120,
        coverImage: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=800&q=80',
        gallery: [
          'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80'
        ],
        availableSlots: ['Sunrise Golden Hour (06:00 AM - 09:30 AM)', 'Afternoon Architectural (11:00 AM - 02:30 PM)', 'Twilight Sunset Glow (04:00 PM - 07:30 PM)', 'Full Day Exclusive (06:00 AM - 07:00 PM)'],
        photographyPermissions: 'Formal commercial shoot permit pre-cleared with venue authority. Digital permit voucher issued upon booking.',
        droneRestrictions: category === 'Royal Palaces' || cityObj.city === 'Delhi' 
          ? 'Strictly DGCA / Police pre-notified micro drones only; prohibited directly above historic sanctums.'
          : 'Green-zone commercial micro-drone operations permitted with venue manager signoff.',
        facilities: {
          changingRooms: true,
          makeupRooms: idCounter % 2 === 0,
          parkingAvailable: true,
          washrooms: true,
          propsKitAvailable: idCounter % 3 === 0,
          airConditionedRooms: idCounter % 2 === 0,
          powerBackup: true
        },
        maxCrewCapacity: 8 + (idCounter % 15),
        weatherRestrictions: 'Monsoon covered arcades and sheltered verandas available during unexpected rains.',
        safetyRequirements: 'Verified identity passes for all camera crew; security officer stationed on gate.',
        cancellationPolicy: '100% refund up to 7 days before shoot slot. Free date rescheduling for heavy rain alerts.'
      });

      idCounter++;
    });
  });

  return locations;
}

// ==========================================
// 150 INTERACTIVE ACTIVITIES & ENTERTAINMENT
// ==========================================
export function generate150Activities(): ActivityListing[] {
  const activityTemplates = [
    { name: '4K Drone Aerial Cinema Session', category: 'Photography & Media', price: 6500, duration: '2 Hours', icon: 'Plane', description: 'DGCA licensed master pilot capturing 60fps sweeps and reveals' },
    { name: 'Celebrity Makeup & Hair Transformation', category: 'Styling & Beauty', price: 8000, duration: '3 Hours', icon: 'Sparkles', description: 'Bridal stylist with luxury cosmetics and look changes' },
    { name: '1948 Classic Convertible Vintage Car Prop', category: 'Automobile & Transport', price: 9500, duration: '4 Hours', icon: 'Car', description: 'Chauffeured vintage roadster for cinematic couple portraits' },
    { name: 'Private 55ft Luxury Yacht Charter', category: 'Yacht & Maritime', price: 28000, duration: '3 Hours', icon: 'Compass', description: 'Arabian sea cruise with certified captain and sound system' },
    { name: 'Sunset Lake Pichola Solar Boat Cruise', category: 'Yacht & Maritime', price: 7500, duration: '2 Hours', icon: 'Compass', description: 'Private traditional wooden boat with City Palace backdrop' },
    { name: 'Underwater Pool Sequence Cinematography', category: 'Extreme & Adventure', price: 12000, duration: '3 Hours', icon: 'Camera', description: 'Waterproof cinema rig with certified PADI lifeguard on set' },
    { name: 'Desert Camel Caravan Sunset Safari', category: 'Culture & Nature', price: 4500, duration: '2 Hours', icon: 'Palmtree', description: 'Decorated camel pair and Thar dune guide for sunset silhouettes' },
    { name: 'Live Indie Acoustic Guitarist Session', category: 'Music & Nightlife', price: 6000, duration: '2 Hours', icon: 'Music', description: 'Romantic live guitarist for proposals, sundowners and parties' },
    { name: 'Headline Club DJ & Sound Rig Setup', category: 'Music & Nightlife', price: 15000, duration: '4 Hours', icon: 'Music', description: 'Pro sound console, club bass bins, moving head lights and haze' },
    { name: 'Silent Disco Wireless Headset System (20 Pax)', category: 'Music & Nightlife', price: 8500, duration: 'Full Night', icon: 'Music', description: 'Multi-channel wireless headphones complying with 10 PM noise laws' },
    { name: 'Live Gourmet Woodfired Pizza & BBQ Grill', category: 'Culinary & Dining', price: 9500, duration: '3 Hours', icon: 'Utensils', description: 'Chef on site grilling gourmet skewers, sliders and thin-crust pizza' },
    { name: 'Artisan Non-Alcoholic Mocktail Mixologist', category: 'Culinary & Dining', price: 5500, duration: '3 Hours', icon: 'GlassWater', description: 'Craft botanicals, smoked berries, kombuchas and fresh citrus mixes' },
    { name: 'Royal Turban & Welcome Dhol Procession', category: 'Culture & Nature', price: 6500, duration: '1 Hour', icon: 'Crown', description: 'Authentic Rajasthani welcome with royal turbans and nagada drums' },
    { name: 'Express Same-Day Instagram Reel Desk', category: 'Photography & Media', price: 4500, duration: '6 Hours', icon: 'Film', description: 'On-site video editor delivering 4K 60fps vertical reel before midnight' },
    { name: 'Grade IV White Water Rafting Expedition', category: 'Extreme & Adventure', price: 3500, duration: '4 Hours', icon: 'Compass', description: '26km river rafting in Rishikesh with certified rescue kayakers' }
  ];

  const cities = ['Ahmedabad', 'Udaipur', 'Jaipur', 'Goa', 'Mumbai', 'Delhi', 'Manali', 'Bengaluru', 'Surat', 'Dubai'];
  const activities: ActivityListing[] = [];
  let count = 1;

  for (let i = 0; i < 15; i++) {
    const tmpl = activityTemplates[i % activityTemplates.length];
    for (let c = 0; c < 10; c++) {
      const city = cities[c];
      activities.push({
        id: `act-${count}`,
        name: `${tmpl.name} (${city})`,
        category: tmpl.category,
        destination: city,
        pricePerPersonOrGroup: tmpl.price,
        duration: tmpl.duration,
        minPax: 2,
        maxPax: 25,
        rating: Number((4.84 + ((count % 16) * 0.01)).toFixed(2)),
        reviewCount: 20 + (count * 3) % 80,
        imageUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=600&q=80',
        description: `${tmpl.description} in ${city}. Verified professional execution with strict safety standards.`,
        inclusions: ['All specialized equipment and certified operator', 'Safety briefing and commercial insurance', 'Dedicated on-site coordinator support'],
        tags: [tmpl.category, city, 'Verified Activity']
      });
      count++;
    }
  }

  return activities;
}
