export interface Place {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  rating?: number;
  distance?: string;
}

export interface PlacesData {
  malls: Place[];
  hotels: Place[];
  colleges: Place[];
  temples: Place[];
}

export const placesData: PlacesData = {
  malls: [
    {
      id: "mall-1",
      name: "Phoenix Mall",
      address: "Velachery Main Road, Velachery, Chennai",
      lat: 12.9759,
      lng: 80.2212,
      rating: 4.2,
      distance: "2.3 km"
    },
    {
      id: "mall-2",
      name: "Express Avenue Mall",
      address: "Royapettah, Chennai",
      lat: 13.0569,
      lng: 80.2586,
      rating: 4.1,
      distance: "4.1 km"
    },
    {
      id: "mall-3",
      name: "Forum Vijaya Mall",
      address: "Vijaya Nagar, Vadapalani, Chennai",
      lat: 13.0500,
      lng: 80.2121,
      rating: 4.3,
      distance: "6.2 km"
    },
    {
      id: "mall-4",
      name: "Spencer Plaza",
      address: "Anna Salai, Chennai",
      lat: 13.0604,
      lng: 80.2644,
      rating: 4.0,
      distance: "3.8 km"
    },
    {
      id: "mall-5",
      name: "Chennai City Centre",
      address: "R.K. Salai, Mylapore, Chennai",
      lat: 13.0368,
      lng: 80.2676,
      rating: 4.4,
      distance: "5.5 km"
    }
  ],
  hotels: [
    {
      id: "hotel-1",
      name: "ITC Grand Chola",
      address: "63 Mount Road, Guindy, Chennai",
      lat: 13.0108,
      lng: 80.2205,
      rating: 4.6,
      distance: "8.2 km"
    },
    {
      id: "hotel-2",
      name: "Taj Coromandel",
      address: "37 Nungambakkam High Road, Chennai",
      lat: 13.0609,
      lng: 80.2496,
      rating: 4.5,
      distance: "2.9 km"
    },
    {
      id: "hotel-3",
      name: "The Leela Palace",
      address: "Adyar, Chennai",
      lat: 12.9911,
      lng: 80.2496,
      rating: 4.7,
      distance: "9.1 km"
    },
    {
      id: "hotel-4",
      name: "Radisson Blu",
      address: "Raj Bhavan Road, Chennai",
      lat: 13.0405,
      lng: 80.2337,
      rating: 4.3,
      distance: "4.7 km"
    },
    {
      id: "hotel-5",
      name: "Hyatt Regency",
      address: "365 Anna Salai, Teynampet, Chennai",
      lat: 13.0425,
      lng: 80.2514,
      rating: 4.4,
      distance: "3.2 km"
    }
  ],
  colleges: [
    {
      id: "college-1",
      name: "Indian Institute of Technology Madras",
      address: "IIT P.O., Chennai",
      lat: 12.9915,
      lng: 80.2337,
      rating: 4.8,
      distance: "10.5 km"
    },
    {
      id: "college-2",
      name: "Anna University",
      address: "Sardar Patel Road, Guindy, Chennai",
      lat: 13.0108,
      lng: 80.2354,
      rating: 4.5,
      distance: "7.8 km"
    },
    {
      id: "college-3",
      name: "Loyola College",
      address: "Nungambakkam, Chennai",
      lat: 13.0638,
      lng: 80.2362,
      rating: 4.6,
      distance: "3.1 km"
    },
    {
      id: "college-4",
      name: "Madras Christian College",
      address: "Tambaram, Chennai",
      lat: 12.9237,
      lng: 80.1243,
      rating: 4.4,
      distance: "15.2 km"
    },
    {
      id: "college-5",
      name: "Ethiraj College for Women",
      address: "Egmore, Chennai",
      lat: 13.0732,
      lng: 80.2609,
      rating: 4.3,
      distance: "1.8 km"
    }
  ],
  temples: [
    {
      id: "temple-1",
      name: "Kapaleeshwarar Temple",
      address: "Mylapore, Chennai",
      lat: 13.0339,
      lng: 80.2696,
      rating: 4.7,
      distance: "5.3 km"
    },
    {
      id: "temple-2",
      name: "Parthasarathy Temple",
      address: "Triplicane, Chennai",
      lat: 13.0583,
      lng: 80.2750,
      rating: 4.6,
      distance: "4.2 km"
    },
    {
      id: "temple-3",
      name: "Marundeeswarar Temple",
      address: "Thiruvanmiyur, Chennai",
      lat: 12.9830,
      lng: 80.2594,
      rating: 4.5,
      distance: "8.9 km"
    },
    {
      id: "temple-4",
      name: "Ashtalakshmi Temple",
      address: "Besant Nagar, Chennai",
      lat: 13.0000,
      lng: 80.2667,
      rating: 4.4,
      distance: "7.1 km"
    },
    {
      id: "temple-5",
      name: "Vadapalani Murugan Temple",
      address: "Vadapalani, Chennai",
      lat: 13.0500,
      lng: 80.2121,
      rating: 4.8,
      distance: "6.4 km"
    }
  ]
};
