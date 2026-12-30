
const sampleListings = [
    {
        title: "Cozy BeachFront Cottage",
        description: "Escape to this charming beachfront cottage for a relaxing getaway. Enjoy ocean views and peaceful sunsets.",
        image: {
            filename: "listingimage",
           url:  "https://plus.unsplash.com/premium_photo-1681922761648-d5e2c3972982?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        },
        price: 1500,
        location: "Malibu",
        country: "United States",
    },
    {
        title: "Luxury Mountain Villa",
        description: "Experience luxury in this beautiful mountain villa surrounded by nature and breathtaking views.",
        image: {
             filename: "listingimage",
             url:  "https://images.unsplash.com/photo-1622015663381-d2e05ae91b72?q=80&w=1423&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        },
        price: 2500,
        location: "Aspen",
        country: "United States",
    },
    {
        title: "Modern City Apartment",
        description: "Stay in a stylish apartment located in the heart of the city. Perfect for business and leisure travelers.",
        image: {
            filename: "listingimage",
             url:  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        },
        price: 1800,
        location: "New York",
        country: "United States",
    },
    {
        title: "Tropical Paradise Resort",
        description: "Relax in this tropical paradise with beautiful beaches, crystal-clear water, and amazing scenery.",
        image: {
               filename: "listingimage",
             url: "https://images.unsplash.com/photo-1790271975495-441d22f6af56?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        },
        price: 3000,
        location: "Bali",
        country: "Indonesia",
    },
    {
        title: "Peaceful Lake House",
        description: "Enjoy a peaceful getaway in this cozy lake house with stunning lake views and fresh air.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1628620801061-51e05d0ad917?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        },
        price: 2000,
        location: "Lake Tahoe",
        country: "United States",
    },
    {
        title: "Elegant Paris Apartment",
        description: "Discover the charm of Paris in this elegant apartment located near famous landmarks and cafes.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1581262177533-1b1760b87952?q=80&w=662&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        },
        price: 2200,
        location: "Paris",
        country: "France",
    },
    {
        title: "Desert Luxury Camp",
        description: "Enjoy a unique desert experience with luxury tents, beautiful dunes, and magical sunsets.",
       image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1677836157562-5e24481b6b69?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        },
        price: 1700,
        location: "Dubai",
        country: "United Arab Emirates",
    },
    {
        title: "Royal Heritage Palace",
        description: "Experience royal hospitality in this beautiful heritage property with traditional architecture.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1738482224201-eb499b160d72?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        },
        price: 3500,
        location: "Jaipur",
        country: "India",
    },
    {
        title: "Hilltop Wooden Cottage",
        description: "Escape to this peaceful wooden cottage surrounded by green hills and beautiful mountain views.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1651696153178-6ea88b8b7c25?q=80&w=1126&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        },
        price: 1200,
        location: "Manali",
        country: "India",
    },
    {
        title: "Luxury Sea View Villa",
        description: "Enjoy a luxurious stay in this sea-facing villa with a private pool and stunning ocean views.",
       image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1657579813217-777707525f94?q=80&w=1199&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        },
        price: 4000,
        location: "Goa",
        country: "India",
    },
    {
    title: "Luxury Oceanfront Villa",
    description: "Enjoy a luxurious stay in this beautiful oceanfront villa with stunning sea views and a private pool.",
   image: {
            filename: "listingimage",
            url: "https://plus.unsplash.com/premium_photo-1733353221675-2ad78a83c43b?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        },
    price: 4500,
    location: "Santorini",
    country: "Greece",
},
{
    title: "Rustic Countryside Farmhouse",
    description: "Escape city life and enjoy a peaceful stay in this charming farmhouse surrounded by green fields.",
   image: {
            filename: "listingimage",
            url: "https://plus.unsplash.com/premium_photo-1755612257195-9638799b2b23?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        },
    price: 1800,
    location: "Tuscany",
    country: "Italy",
},
{
    title: "Modern Skyline Penthouse",
    description: "Experience city living in this stylish penthouse with panoramic skyline views and modern interiors.",
   image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1706043890009-9aae000532cd?q=80&w=936&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        },
    price: 3200,
    location: "London",
    country: "United Kingdom",
},
{
    title: "Snowy Mountain Chalet",
    description: "Relax in this cozy mountain chalet with warm interiors, snowy landscapes, and breathtaking views.",
   image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1687965832326-ed341959a575?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        },
    price: 2800,
    location: "Zermatt",
    country: "Switzerland",
},
{
    title: "Tropical Beach Bungalow",
    description: "Stay in a beautiful beach bungalow surrounded by palm trees and crystal-clear turquoise waters.",
   image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1735410883018-3b378f37af39?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        },
    price: 2100,
    location: "Phuket",
    country: "Thailand",
},
{
    title: "Traditional Japanese Ryokan",
    description: "Experience Japanese culture in this traditional ryokan featuring peaceful gardens and authentic interiors.",
    image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1610333684078-c89bd57f2e46?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        },
    price: 2600,
    location: "Kyoto",
    country: "Japan",
},
{
    title: "Luxury Desert Retreat",
    description: "Discover the beauty of the desert in this luxurious retreat with elegant rooms and spectacular dunes.",
   image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1783696233275-9bb66869496c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        },
    price: 3800,
    location: "Marrakech",
    country: "Morocco",
},
{
    title: "Cozy Riverside Cabin",
    description: "Enjoy a relaxing getaway in this charming riverside cabin surrounded by forests and flowing water.",
   image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1763439308460-be349b79c180?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        },
    price: 1600,
    location: "Rishikesh",
    country: "India",
},
{
    title: "Elegant Heritage Haveli",
    description: "Experience royal Indian hospitality in this beautiful heritage haveli with traditional architecture.",
   image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1632641252948-ccbc2fb7d6e9?q=80&w=664&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        },
    price: 2400,
    location: "Udaipur",
    country: "India",
},
{
    title: "Modern Beachside Apartment",
    description: "Stay in this stylish apartment near the beach with comfortable interiors and beautiful sunset views.",
   image: {
            filename: "listingimage",
            url: "https://plus.unsplash.com/premium_photo-1697730025566-f22fc1788ddc?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        },
    price: 1900,
    location: "Miami",
    country: "United States",
},

];



export default sampleListings;