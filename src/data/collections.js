// src/data/collections.js
const u = (id, w = 1600) =>
    `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const COLLECTIONS = [
    {
        id: "fluffy",
        title: "Fluffy Sofa Set",
        // main hero image (verified Unsplash ids)
        image: u("photo-1616596876465-4c3a4a1fb4d3", 1600),
        // small preview image shown at right
        preview: u("photo-1600585154340-be6161a56a0c", 800),
        // hotspots positions (x%, y%) for the circular markers
        hotspots: [
            { id: "h1", x: 22, y: 55 },
            { id: "h2", x: 36, y: 35 },
            { id: "h3", x: 55, y: 48 },
            { id: "h4", x: 84, y: 60 },
        ],
    },
    {
        id: "cozy",
        title: "Cozy Corner",
        image: u("photo-1554995207-c18c203602cb", 1600),
        preview: u("photo-1598300053655-fd7b9e45f61c", 800),
        hotspots: [
            { id: "h1", x: 30, y: 48 },
            { id: "h2", x: 46, y: 32 },
            { id: "h3", x: 70, y: 54 },
        ],
    },
    {
        id: "modern",
        title: "Modern Living",
        image: u("photo-1507089947368-19c1da9775ae", 1600),
        preview: u("photo-1554995207-c18c203602cb", 800),
        hotspots: [
            { id: "h1", x: 18, y: 52 },
            { id: "h2", x: 50, y: 40 },
            { id: "h3", x: 78, y: 62 },
        ],
    },
];
