// Sample content inserted into MongoDB the first time the site runs (see lib/seed.ts).
// After that, everything is managed from the admin panel. Images are files in /public/images.

export type SeedDestination = {
  slug: string;
  name: string;
  country: string;
  image: string; // Unsplash photo id
  tours: number;
  startingFrom: number;
  region: "Pakistan" | "Asia" | "Middle East" | "Europe";
};

export type SeedPackage = {
  slug: string;
  title: string;
  location: string;
  image: string;
  days: number;
  nights: number;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  category: "Domestic" | "International" | "Umrah" | "Honeymoon";
  groupSize: string;
  overview: string;
  highlights: string[];
  included: string[];
  excluded: string[];
  itinerary: { day: number; title: string; detail: string }[];
};

export const seedDestinations: SeedDestination[] = [
  { slug: "hunza", name: "Hunza Valley", country: "Pakistan", image: "1506905925346-21bda4d32df4", tours: 8, startingFrom: 45000, region: "Pakistan" },
  { slug: "skardu", name: "Skardu", country: "Pakistan", image: "1501785888041-af3ef285b470", tours: 6, startingFrom: 55000, region: "Pakistan" },
  { slug: "dubai", name: "Dubai", country: "UAE", image: "1512453979798-5ea266f8880c", tours: 10, startingFrom: 185000, region: "Middle East" },
  { slug: "istanbul", name: "Istanbul", country: "Turkey", image: "1524231757912-21f4fe3a7200", tours: 7, startingFrom: 245000, region: "Europe" },
  { slug: "bali", name: "Bali", country: "Indonesia", image: "1537996194471-e657df975ab4", tours: 5, startingFrom: 265000, region: "Asia" },
  { slug: "maldives", name: "Maldives", country: "Maldives", image: "1514282401047-d79a71a590e8", tours: 4, startingFrom: 320000, region: "Asia" },
  { slug: "paris", name: "Paris", country: "France", image: "1502602898657-3e91760cbb34", tours: 3, startingFrom: 450000, region: "Europe" },
  { slug: "tokyo", name: "Tokyo", country: "Japan", image: "1540959733332-eab4deabeeaf", tours: 3, startingFrom: 520000, region: "Asia" },
];

export const seedPackages: SeedPackage[] = [
  {
    slug: "hunza-naltar-5-days",
    title: "Hunza & Naltar Valley Tour",
    location: "Gilgit-Baltistan, Pakistan",
    image: "1506905925346-21bda4d32df4",
    days: 5,
    nights: 4,
    price: 45000,
    oldPrice: 52000,
    rating: 4.8,
    reviews: 126,
    category: "Domestic",
    groupSize: "Up to 20 people",
    overview:
      "See Karimabad, Attabad Lake, Passu Cones and Naltar's colourful lakes. The tour includes comfortable transport, hotel stays and an experienced local guide.",
    highlights: ["Attabad Lake boating", "Baltit & Altit Fort", "Passu Cones viewpoint", "Naltar Lakes jeep safari"],
    included: ["Transport in AC coaster", "Hotel stay (twin sharing)", "Daily breakfast & dinner", "Tour guide", "Jeep for Naltar"],
    excluded: ["Lunch", "Personal expenses", "Entry tickets", "Travel insurance"],
    itinerary: [
      { day: 1, title: "Islamabad to Chilas", detail: "Depart early morning via Karakoram Highway. Overnight stay in Chilas." },
      { day: 2, title: "Chilas to Hunza", detail: "Drive to Hunza with stops at Nanga Parbat viewpoint and Rakaposhi." },
      { day: 3, title: "Hunza sightseeing", detail: "Visit Attabad Lake, Passu Cones, Hussaini Bridge and Baltit Fort." },
      { day: 4, title: "Naltar Valley", detail: "Jeep safari to Naltar's lakes and pine forests, then return to Gilgit." },
      { day: 5, title: "Return to Islamabad", detail: "Return journey with arrival late at night." },
    ],
  },
  {
    slug: "skardu-shangrila-6-days",
    title: "Skardu & Deosai Adventure",
    location: "Skardu, Pakistan",
    image: "1501785888041-af3ef285b470",
    days: 6,
    nights: 5,
    price: 55000,
    rating: 4.7,
    reviews: 94,
    category: "Domestic",
    groupSize: "Up to 18 people",
    overview:
      "Visit Shangrila Resort, Upper Kachura Lake, the cold desert and the Deosai Plains, one of the highest plateaus in the world.",
    highlights: ["Shangrila Resort", "Deosai National Park", "Sarfaranga Cold Desert", "Manthokha Waterfall"],
    included: ["Transport", "Hotel stay", "Breakfast & dinner", "Jeep for Deosai", "Guide"],
    excluded: ["Lunch", "Personal expenses", "Insurance"],
    itinerary: [
      { day: 1, title: "Islamabad to Chilas", detail: "Drive along the Karakoram Highway." },
      { day: 2, title: "Chilas to Skardu", detail: "Scenic drive along the Indus River." },
      { day: 3, title: "Skardu lakes", detail: "Shangrila and Upper Kachura Lake." },
      { day: 4, title: "Deosai Plains", detail: "Full-day jeep safari to Sheosar Lake." },
      { day: 5, title: "Manthokha & desert", detail: "Waterfall visit and sunset at the cold desert." },
      { day: 6, title: "Return", detail: "Fly or drive back to Islamabad." },
    ],
  },
  {
    slug: "dubai-city-5-days",
    title: "Dubai City & Desert Safari",
    location: "Dubai, UAE",
    image: "1512453979798-5ea266f8880c",
    days: 5,
    nights: 4,
    price: 185000,
    oldPrice: 210000,
    rating: 4.9,
    reviews: 210,
    category: "International",
    groupSize: "Private / Family",
    overview:
      "Go up the Burj Khalifa, take a dhow cruise at the Marina and enjoy an evening desert safari with BBQ dinner. Includes visa, flights and a 4-star hotel.",
    highlights: ["Burj Khalifa 124th floor", "Desert safari with BBQ", "Marina dhow cruise", "Dubai Mall & fountain show"],
    included: ["Return air ticket", "UAE tourist visa", "4-star hotel with breakfast", "Airport transfers", "City tour"],
    excluded: ["Lunch & dinner (except safari)", "Tourism Dirham fee", "Personal expenses"],
    itinerary: [
      { day: 1, title: "Arrival in Dubai", detail: "Airport pickup and hotel check-in. Evening at leisure." },
      { day: 2, title: "City tour & Burj Khalifa", detail: "Half-day city tour followed by Burj Khalifa visit." },
      { day: 3, title: "Desert safari", detail: "Dune bashing, camel ride and BBQ dinner with live shows." },
      { day: 4, title: "Marina cruise", detail: "Shopping day with an evening dhow cruise." },
      { day: 5, title: "Departure", detail: "Check out and transfer to the airport." },
    ],
  },
  {
    slug: "turkey-explorer-7-days",
    title: "Turkey Explorer: Istanbul & Cappadocia",
    location: "Istanbul, Turkey",
    image: "1524231757912-21f4fe3a7200",
    days: 7,
    nights: 6,
    price: 245000,
    rating: 4.8,
    reviews: 132,
    category: "International",
    groupSize: "Up to 15 people",
    overview:
      "Visit Istanbul's historic sites, take a Bosphorus cruise and see Cappadocia's fairy chimneys, with an optional hot-air balloon ride.",
    highlights: ["Hagia Sophia & Blue Mosque", "Bosphorus cruise", "Cappadocia fairy chimneys", "Grand Bazaar"],
    included: ["Flights", "Visa assistance", "Hotels with breakfast", "Domestic flight to Cappadocia", "Guided tours"],
    excluded: ["Balloon ride", "Lunch & dinner", "Personal expenses"],
    itinerary: [
      { day: 1, title: "Arrive Istanbul", detail: "Hotel check-in and an evening walk around Taksim." },
      { day: 2, title: "Old city tour", detail: "Hagia Sophia, Blue Mosque, Topkapi Palace." },
      { day: 3, title: "Bosphorus", detail: "Cruise and Grand Bazaar shopping." },
      { day: 4, title: "Fly to Cappadocia", detail: "Evening sunset viewpoint." },
      { day: 5, title: "Cappadocia tour", detail: "Underground city, Göreme open-air museum." },
      { day: 6, title: "Back to Istanbul", detail: "Free day for shopping." },
      { day: 7, title: "Departure", detail: "Airport transfer." },
    ],
  },
  {
    slug: "umrah-economy-15-days",
    title: "Economy Umrah Package",
    location: "Makkah & Madinah, Saudi Arabia",
    image: "1591604129939-f1efa4d9f7fa",
    days: 15,
    nights: 14,
    price: 295000,
    rating: 4.9,
    reviews: 340,
    category: "Umrah",
    groupSize: "Group",
    overview:
      "A complete Umrah package with visa, return flights, hotels close to the Haram, and ziyarat in both Makkah and Madinah.",
    highlights: ["Umrah visa & insurance", "Hotels near Haram", "Ziyarat in Makkah & Madinah", "Guidance by experienced scholars"],
    included: ["Umrah visa", "Return flights", "Hotels (quad sharing)", "Transport between cities", "Ziyarat"],
    excluded: ["Meals", "Personal expenses", "Qurbani"],
    itinerary: [
      { day: 1, title: "Departure to Jeddah", detail: "Arrival and transfer to the Makkah hotel." },
      { day: 2, title: "Perform Umrah", detail: "Group performs Umrah with a guide." },
      { day: 7, title: "Makkah ziyarat", detail: "Visit historic sites around Makkah." },
      { day: 8, title: "Travel to Madinah", detail: "Transfer by bus to Madinah." },
      { day: 15, title: "Return home", detail: "Transfer to the airport for the return flight." },
    ],
  },
  {
    slug: "maldives-honeymoon-5-days",
    title: "Maldives Honeymoon Escape",
    location: "Maldives",
    image: "1514282401047-d79a71a590e8",
    days: 5,
    nights: 4,
    price: 320000,
    oldPrice: 360000,
    rating: 5.0,
    reviews: 58,
    category: "Honeymoon",
    groupSize: "Couple",
    overview:
      "Stay in a water villa with a candle-light dinner and snorkelling in clear water. Built for couples.",
    highlights: ["Water villa stay", "Candle-light dinner", "Snorkelling trip", "Speedboat transfers"],
    included: ["Flights", "Resort with half board", "Speedboat transfers", "Honeymoon setup"],
    excluded: ["Visa on arrival fee", "Personal expenses", "Spa"],
    itinerary: [
      { day: 1, title: "Arrive Malé", detail: "Speedboat to the resort." },
      { day: 2, title: "Relax", detail: "Beach day and couple's spa (optional)." },
      { day: 3, title: "Snorkelling", detail: "Guided reef snorkelling trip." },
      { day: 4, title: "Sunset cruise", detail: "Dolphin-watching cruise and candle-light dinner." },
      { day: 5, title: "Departure", detail: "Transfer back to Malé airport." },
    ],
  },
];

export const services = [
  { icon: "plane", title: "Flight Booking", text: "Domestic and international tickets on all major airlines at good fares." },
  { icon: "hotel", title: "Hotel Reservations", text: "Hand-picked hotels and resorts for every budget, from budget stays to 5-star." },
  { icon: "visa", title: "Visa Assistance", text: "Help with documents and applications for tourist, visit and Umrah visas." },
  { icon: "kaaba", title: "Hajj & Umrah", text: "Complete packages with hotels near the Haram and guided ziyarat." },
  { icon: "car", title: "Car Rental", text: "Cars and coasters with drivers for city trips and northern tours." },
  { icon: "shield", title: "Travel Insurance", text: "Cover for medical emergencies and trip cancellations." },
];

export const seedTestimonials = [
  { name: "Ayesha Khan", city: "Lahore", image: "1494790108377-be9c29b29330", rating: 5, text: "The Hunza trip was well organised. The hotels were clean, the guide knew the area and everything ran on time." },
  { name: "Usman Ali", city: "Karachi", image: "1507003211169-0a1dd7228f2d", rating: 5, text: "They handled our Dubai visa and tickets within a week. The family package was good value for money." },
  { name: "Fatima Malik", city: "Islamabad", image: "1438761681033-6461ffad8d80", rating: 5, text: "Our Umrah went smoothly. The hotel was close to the Haram and the team checked on us every day." },
];

export const stats = [
  { value: "12K+", label: "Happy Travellers" },
  { value: "150+", label: "Tour Packages" },
  { value: "40+", label: "Destinations" },
  { value: "10+", label: "Years Experience" },
];

export const faqs = [
  { q: "How do I book a tour?", a: "Choose a package and click Book Now, or contact us on WhatsApp. Our team will confirm availability and send the payment details." },
  { q: "Do you help with visas?", a: "Yes. We help with the documents and application for tourist, visit and Umrah visas for most countries." },
  { q: "Can I customise a package?", a: "Yes. Tell us your dates, budget and preferences and we will put together a custom plan." },
  { q: "What is your cancellation policy?", a: "Cancellations made 15 or more days before departure get a refund minus service charges. Airline and hotel policies also apply." },
];
