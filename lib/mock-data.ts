/**
 * Mock Data for ChargeShare App
 * 
 * This file contains all the mock data used throughout the app.
 * When you're ready to connect to a real backend, you'll replace
 * the data fetching logic in each component with actual API calls.
 */

// Types for our data structures
export interface Charger {
  id: string;
  hostName: string;
  hostAvatar: string;
  address: string;
  pricePerKwh: number;
  distance: number; // in miles
  chargerType: "Level 1" | "Level 2" | "DC Fast";
  powerOutput: number; // in kW
  rating: number;
  reviewCount: number;
  amenities: string[];
  description: string;
  availability: TimeSlot[];
  images: string[];
}

export interface TimeSlot {
  date: string; // Format: "YYYY-MM-DD"
  slots: {
    time: string; // Format: "HH:MM"
    available: boolean;
  }[];
}

export interface Booking {
  id: string;
  chargerId: string;
  chargerName: string;
  hostName: string;
  date: string;
  timeSlot: string;
  duration: number; // in hours
  estimatedKwh: number;
  totalCost: number;
  status: "upcoming" | "completed" | "cancelled";
}

export interface HostStats {
  totalEarnings: number;
  monthlyEarnings: number;
  totalSessions: number;
  totalKwhDelivered: number;
  averageRating: number;
}

// Generate availability for the next 7 days
function generateAvailability(): TimeSlot[] {
  const slots: TimeSlot[] = [];
  const today = new Date();

  for (let i = 0; i < 7; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() + i);
    const dateStr = date.toISOString().split("T")[0];

    slots.push({
      date: dateStr,
      slots: [
        { time: "08:00", available: Math.random() > 0.3 },
        { time: "10:00", available: Math.random() > 0.3 },
        { time: "12:00", available: Math.random() > 0.3 },
        { time: "14:00", available: Math.random() > 0.3 },
        { time: "16:00", available: Math.random() > 0.3 },
        { time: "18:00", available: Math.random() > 0.3 },
        { time: "20:00", available: Math.random() > 0.3 },
      ],
    });
  }

  return slots;
}

// Mock charger listings
export const chargers: Charger[] = [
  {
    id: "1",
    hostName: "Sarah Johnson",
    hostAvatar: "SJ",
    address: "123 Oak Street, San Francisco, CA",
    pricePerKwh: 0.18,
    distance: 0.5,
    chargerType: "Level 2",
    powerOutput: 7.2,
    rating: 4.8,
    reviewCount: 24,
    amenities: ["WiFi", "Covered Parking", "Restroom"],
    description:
      "Welcome to my home charging station! I have a Tesla Wall Connector that works with all EVs via adapter. Covered parking spot in a quiet residential neighborhood. Feel free to use our WiFi while you wait.",
    availability: generateAvailability(),
    images: ["/charger-1.jpg"],
  },
  {
    id: "2",
    hostName: "Michael Chen",
    hostAvatar: "MC",
    address: "456 Pine Avenue, Oakland, CA",
    pricePerKwh: 0.15,
    distance: 1.2,
    chargerType: "Level 2",
    powerOutput: 11.5,
    rating: 4.9,
    reviewCount: 42,
    amenities: ["Solar Powered", "Covered Parking", "Pet Friendly"],
    description:
      "100% solar-powered charging! Our home runs entirely on renewable energy, so you can charge guilt-free. We have two friendly dogs, so pet lovers are welcome!",
    availability: generateAvailability(),
    images: ["/charger-2.jpg"],
  },
  {
    id: "3",
    hostName: "Emily Rodriguez",
    hostAvatar: "ER",
    address: "789 Maple Drive, Berkeley, CA",
    pricePerKwh: 0.22,
    distance: 2.1,
    chargerType: "DC Fast",
    powerOutput: 50,
    rating: 4.7,
    reviewCount: 18,
    amenities: ["Fast Charging", "Coffee Available", "Workspace"],
    description:
      "DC Fast Charging available! Perfect for a quick top-up. I have a small home office setup you can use while waiting, and I always have fresh coffee brewing.",
    availability: generateAvailability(),
    images: ["/charger-3.jpg"],
  },
  {
    id: "4",
    hostName: "David Kim",
    hostAvatar: "DK",
    address: "321 Cedar Lane, Palo Alto, CA",
    pricePerKwh: 0.12,
    distance: 3.5,
    chargerType: "Level 1",
    powerOutput: 1.4,
    rating: 4.5,
    reviewCount: 8,
    amenities: ["Budget Friendly", "Quiet Area"],
    description:
      "Basic Level 1 charging at an affordable rate. Great for overnight charging or if you have time to spare. Quiet suburban neighborhood.",
    availability: generateAvailability(),
    images: ["/charger-4.jpg"],
  },
  {
    id: "5",
    hostName: "Lisa Thompson",
    hostAvatar: "LT",
    address: "555 Birch Street, Mountain View, CA",
    pricePerKwh: 0.2,
    distance: 4.2,
    chargerType: "Level 2",
    powerOutput: 9.6,
    rating: 4.6,
    reviewCount: 31,
    amenities: ["Solar Powered", "Garden Access", "EV Enthusiast"],
    description:
      "Fellow EV enthusiast here! Love meeting other electric vehicle owners. My charger is powered by rooftop solar panels. Feel free to relax in the garden while charging.",
    availability: generateAvailability(),
    images: ["/charger-5.jpg"],
  },
  {
    id: "6",
    hostName: "James Wilson",
    hostAvatar: "JW",
    address: "888 Elm Court, San Jose, CA",
    pricePerKwh: 0.16,
    distance: 5.8,
    chargerType: "Level 2",
    powerOutput: 7.2,
    rating: 4.4,
    reviewCount: 15,
    amenities: ["Covered Parking", "Security Camera", "Well Lit"],
    description:
      "Safe and secure charging location. Covered parking with security cameras and good lighting. Perfect for evening charging sessions.",
    availability: generateAvailability(),
    images: ["/charger-6.jpg"],
  },
];

// Mock bookings for host dashboard
export const hostBookings: Booking[] = [
  {
    id: "b1",
    chargerId: "1",
    chargerName: "Home Charger",
    hostName: "John Driver",
    date: new Date(Date.now() + 86400000).toISOString().split("T")[0], // Tomorrow
    timeSlot: "10:00",
    duration: 2,
    estimatedKwh: 14.4,
    totalCost: 2.59,
    status: "upcoming",
  },
  {
    id: "b2",
    chargerId: "1",
    chargerName: "Home Charger",
    hostName: "Jane Smith",
    date: new Date(Date.now() + 86400000 * 2).toISOString().split("T")[0], // Day after tomorrow
    timeSlot: "14:00",
    duration: 3,
    estimatedKwh: 21.6,
    totalCost: 3.89,
    status: "upcoming",
  },
  {
    id: "b3",
    chargerId: "1",
    chargerName: "Home Charger",
    hostName: "Bob Johnson",
    date: new Date(Date.now() + 86400000 * 3).toISOString().split("T")[0],
    timeSlot: "18:00",
    duration: 2,
    estimatedKwh: 14.4,
    totalCost: 2.59,
    status: "upcoming",
  },
];

// Mock host statistics
export const hostStats: HostStats = {
  totalEarnings: 487.52,
  monthlyEarnings: 156.8,
  totalSessions: 89,
  totalKwhDelivered: 2847,
  averageRating: 4.8,
};

// Helper function to get a charger by ID
export function getChargerById(id: string): Charger | undefined {
  return chargers.find((charger) => charger.id === id);
}

// Helper function to format currency
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

// Helper function to format date
export function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}
