// Demo hotel data used throughout the StayEase website.
const hotels = [
    {
        id: "h1",
        name: "The Fern Residency",
        city: "Jaipur",
        area: "Tonk Road, Jaipur",
        rating: 4.7,
        reviews: 328,
        price: 4200,
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1100&q=85",
        description: "A calm, contemporary stay with warm hospitality and easy access to the city's best-known sights.",
        amenities: ["Free Wi-Fi", "Swimming pool", "Restaurant", "Air conditioning", "Room service"],
        rooms: [
            { id: "deluxe", name: "Deluxe Room", description: "Comfortable room for up to 2 guests", price: 4200, capacity: 2 },
            { id: "suite", name: "Premium Suite", description: "Extra space with a separate sitting area", price: 6800, capacity: 3 }
        ]
    },
    {
        id: "h2",
        name: "Samode Haveli",
        city: "Jaipur",
        area: "Gangapole, Jaipur",
        rating: 4.9,
        reviews: 512,
        price: 7800,
        image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1100&q=85",
        description: "A heritage-style retreat with elegant courtyards, thoughtful details and a peaceful atmosphere.",
        amenities: ["Free Wi-Fi", "Heritage courtyard", "Swimming pool", "Restaurant", "Breakfast"],
        rooms: [
            { id: "heritage", name: "Heritage Room", description: "Classic room with traditional details", price: 7800, capacity: 2 },
            { id: "royal", name: "Royal Suite", description: "Spacious suite with a courtyard view", price: 11200, capacity: 3 }
        ]
    },
    {
        id: "h3",
        name: "Lakeview Retreat",
        city: "Udaipur",
        area: "Ambamata, Udaipur",
        rating: 4.6,
        reviews: 246,
        price: 5600,
        image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1100&q=85",
        description: "An inviting getaway inspired by the relaxed rhythm and beautiful scenery of Udaipur.",
        amenities: ["Free Wi-Fi", "Lake-facing terrace", "Restaurant", "Air conditioning", "Parking"],
        rooms: [
            { id: "classic", name: "Classic Room", description: "Bright room for a relaxed city break", price: 5600, capacity: 2 },
            { id: "view", name: "Lake View Suite", description: "Suite with a private lake-facing balcony", price: 8900, capacity: 3 }
        ]
    },
    {
        id: "h4",
        name: "The Orchid Grand",
        city: "Delhi",
        area: "Aerocity, New Delhi",
        rating: 4.5,
        reviews: 419,
        price: 6400,
        image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1100&q=85",
        description: "A polished city hotel with comfortable rooms and convenient connections across Delhi.",
        amenities: ["Free Wi-Fi", "Fitness centre", "Restaurant", "Airport shuttle", "Room service"],
        rooms: [
            { id: "superior", name: "Superior Room", description: "Well-appointed room for up to 2 guests", price: 6400, capacity: 2 },
            { id: "executive", name: "Executive Room", description: "Larger room with a work desk and lounge chair", price: 8200, capacity: 3 }
        ]
    },
    {
        id: "h5",
        name: "Mango Tree Boutique",
        city: "Goa",
        area: "Candolim, Goa",
        rating: 4.8,
        reviews: 381,
        price: 5100,
        image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1100&q=85",
        description: "A laid-back boutique stay with tropical touches, close to the coast and local cafés.",
        amenities: ["Free Wi-Fi", "Outdoor pool", "Garden", "Restaurant", "Breakfast"],
        rooms: [
            { id: "garden", name: "Garden Room", description: "Relaxed room opening towards the garden", price: 5100, capacity: 2 },
            { id: "pool", name: "Poolside Suite", description: "Spacious suite with a poolside sitting area", price: 7600, capacity: 3 }
        ]
    },
    {
        id: "h6",
        name: "Cedar Court",
        city: "Manali",
        area: "Old Manali, Himachal Pradesh",
        rating: 4.7,
        reviews: 198,
        price: 3900,
        image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1100&q=85",
        description: "A cosy mountain escape with warm interiors and beautiful views of the surrounding hills.",
        amenities: ["Free Wi-Fi", "Mountain view", "Restaurant", "Heating", "Parking"],
        rooms: [
            { id: "comfort", name: "Comfort Room", description: "Cosy room for two guests", price: 3900, capacity: 2 },
            { id: "family", name: "Family Room", description: "Larger room suitable for a small family", price: 5900, capacity: 4 }
        ]
    }
];

// Shared helpers keep currency and storage handling consistent.
function formatCurrency(amount) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    }).format(amount);
}

function getStoredData(key, fallback = []) {
    try {
        const savedValue = localStorage.getItem(key);
        return savedValue ? JSON.parse(savedValue) : fallback;
    } catch (error) {
        console.error(`Could not read ${key} from LocalStorage:`, error);
        return fallback;
    }
}

function saveStoredData(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

function getHotelById(hotelId) {
    return hotels.find((hotel) => hotel.id === hotelId);
}