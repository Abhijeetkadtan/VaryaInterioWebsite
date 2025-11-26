// ----------------------------
// PRODUCT CATEGORIES
// ----------------------------

// IMPORTANT:
// Existing categories (sofas, beds, dining, wardrobes, tables) are preserved.
// Varya Interio Products are integrated using the following ID ranges to avoid conflicts:
// VARYA Plantstands: IDs start at 50 (Appended to existing 1-49)
// VARYA Chairs & Sofas: IDs start at 2001
// VARYA Storage: IDs start at 3001
// VARYA Tables: IDs start at 1415
// ----------------------------

// --- VARYA INTERIO DATA MAPPING ---

const VARYA_CHAIRS_AND_SOFAS = [
    {
        "id": 2001,
        "name": "Modern Velvet Accent Chair",
        "subtitle": "Stylish seating for living or dining spaces",
        "img": "https://cdn.zyrosite.com/cdn-ecommerce/store_01K3333A5QDSV38A8MHDCPF29A/assets/aa409b25-c03f-4858-a0aa-5e218e7331ab.png",
        "price": "Enquire",
        "tag": "new",
        "description": "Upholstered in luxurious taupe velvet with a chic open-back silhouette. Sturdy black legs with glamorous gold-tipped feet. Dimensions: 28''W x 26''D x 32''H."
    },
    {
        "id": 2002,
        "name": "Modern Outdoor Lounge Set",
        "subtitle": "Contemporary patio seating with durable metal frames",
        "img": "https://cdn.zyrosite.com/cdn-ecommerce/store_01K3333A5QDSV38A8MHDCPF29A/assets/52464797-9803-417c-8dc3-8642421bea32.png",
        "price": "Enquire",
        "tag": "new",
        "description": "Sofa, two-seater, armchair, coffee table, and side table with black metal frames and light-gray weather-resistant cushions."
    },
    {
        "id": 2003,
        "name": "Modern Blue Sofa",
        "subtitle": "Comfortable and stylish seating for any room",
        "img": "https://cdn.zyrosite.com/cdn-ecommerce/store_01K3333A5QDSV38A8MHDCPF29A/assets/c96e8cb2-a977-467e-afd8-5c4373937de9.png",
        "price": "Enquire",
        "tag": "new",
        "description": "Generously sized three-seater sofa with a sleek black frame and plush blue cushions."
    }
];

const VARYA_STORAGE_CABINETS = [
    {
        "id": 3001,
        "name": "Metal Storage Cabinet (3-Tier)",
        "subtitle": "Secure three-tier organizer with lock",
        "img": "https://cdn.zyrosite.com/cdn-ecommerce/store_01K3333A5QDSV38A8MHDCPF29A/assets/46d2c2c6-c1cd-4368-9238-6d8d6d2a1be0.png",
        "price": "Enquire",
        "tag": "bestseller",
        "description": "Premium metal storage cabinet, three generously sized compartments and a reliable locking mechanism. Measures 72\"H x 36\"W x 18\"D."
    },
    {
        "id": 3002,
        "name": "Metal Shoe Cabinet",
        "subtitle": "Space-saving vertical shoe organizer with lock",
        "img": "https://cdn.zyrosite.com/cdn-ecommerce/store_01K3333A5QDSV38A8MHDCPF29A/assets/b71e9ac3-034c-41a3-831a-496e02c8166c.png",
        "price": "Enquire",
        "tag": "new",
        "description": "Sleek metal shoe cabinet with four spacious compartments and a lockable top compartment. Dimensions: 120cm x 90cm x 30cm."
    },
    {
        "id": 3003,
        "name": "Metal Storage Cabinet (Drawers)",
        "subtitle": "Secure and spacious office organization solution",
        "img": "https://cdn.zyrosite.com/cdn-ecommerce/store_01K3333A5QDSV38A8MHDCPF29A/assets/2320c0be-5110-4fc7-b710-f1500a5614d3.png",
        "price": "Enquire",
        "tag": "new",
        "description": "Sleek black metal storage cabinet with spacious adjustable shelves and two generously sized drawers. Secure, lockable doors."
    },
    {
        "id": 3004,
        "name": "Green Modern Wardrobe",
        "subtitle": "Elegant wardrobe with mirror and drawers",
        "img": "https://cdn.zyrosite.com/cdn-ecommerce/store_01K3333A5QDSV38A8MHDCPF29A/assets/442ef45b-b7dd-4646-9671-e04f98016f05.png",
        "price": "Enquire",
        "tag": "new",
        "description": "Striking green modern wardrobe with a spacious built-in mirror, two roomy drawers, and elegant gold handles."
    }
];

const PLANTERA_SIDE_TABLE = {
    "id": 1415,
    "name": "PLANTERA (Metal Side Table)",
    "subtitle": "Sleek accent furniture for any room",
    "img": "https://cdn.zyrosite.com/cdn-ecommerce/store_01K3333A5QDSV38A8MHDCPF29A/assets/2cc0bbd7-8e47-4abe-a41c-97812f8ba2d1.png",
    "price": "Enquire",
    "tag": "new",
    "description": "Elevate your living space with this sleek black metal side table, designed to blend seamlessly into any modern or contemporary décor. Measuring approximately 18\" W x 18\" D x 22\" H."
};

const VARYA_PLANTSTANDS_FINAL = [
    {
        "id": 50,
        "name": "HALF MOON (Metal Stand)",
        "subtitle": null,
        "img": "https://cdn.zyrosite.com/cdn-ecommerce/store_01K3333A5QDSV38A8MHDCPF29A/assets/14a3504a-f559-4947-bf45-3bfaca902289.png",
        "price": "Enquire",
        "tag": null,
        "description": "Space saving 3 sturdy shelves that can be used to store and display a variety of decorative items, potted plants, toys and other decorations. Dimensions: 1020 x 550 x 300"
    },
    {
        "id": 51,
        "name": "ZENVIRA (Triangular Set)",
        "subtitle": "Sleek geometric stands to elevate your indoor plants",
        "img": "https://cdn.zyrosite.com/cdn-ecommerce/store_01K3333A5QDSV38A8MHDCPF29A%2Fassets%2F4bc2d09e-bfbd-467d-96b1-5a33731ab7fa.jpg",
        "price": "Enquire",
        "tag": "new",
        "description": "Set of three modern plant stands, crafted from durable black metal with a striking triangular design. Dimensions: Small: 12\"H, Medium: 18\"H, Large: 24\"H."
    },
    {
        "id": 52,
        "name": "MOVABLE PLANTER STAND",
        "subtitle": null,
        "img": "https://cdn.zyrosite.com/cdn-ecommerce/store_01K3333A5QDSV38A8MHDCPF29A/assets/0b8f5069-12eb-4cd0-accb-fc61b49596db.png",
        "price": "Enquire",
        "tag": null,
        "description": "Designed specially for heavy planters. Available in different sizes. Easy to move. Dimensions: 1020 x 550 x 300"
    },
    {
        "id": 53,
        "name": "HANGING PLANTER",
        "subtitle": "Modern hanging plant holder for stylish interiors",
        "img": "https://cdn.zyrosite.com/cdn-ecommerce/store_01K3333A5QDSV38A8MHDCPF29A/assets/94a919ad-af77-4c3c-a07c-2b6f6b9a5f6d.png",
        "price": "Enquire",
        "tag": "new",
        "description": "Modern geometric wall planter, featuring a striking black metal frame that elegantly showcases your favorite trailing plants. Measures 12 inches by 8 inches."
    },
    {
        "id": 54,
        "name": "ELVA (Arched Shelf)",
        "subtitle": "Elegant display for indoor plants and decor",
        "img": "https://cdn.zyrosite.com/cdn-ecommerce/store_01K3333A5QDSV38A8MHDCPF29A/assets/c7fa221b-79c7-4929-932e-86a648ed5740.png",
        "price": "Enquire",
        "tag": "new",
        "description": "Sleek black metal plant shelf, expertly crafted with multiple tiers and an eye-catching arched silhouette. Dimensions: 36 inches wide, 24 inches tall, and 12 inches deep."
    },
    {
        "id": 55,
        "name": "LINEA (Raised Planter Box)",
        "subtitle": "Stylish outdoor planter with sturdy metal stand",
        "img": "https://cdn.zyrosite.com/cdn-ecommerce/store_01K3333A5QDSV38A8MHDCPF29A/assets/01f1dbaa-6102-44e6-9c36-96df7c684876.png",
        "price": "Enquire",
        "tag": "new",
        "description": "Contemporary raised planter box with a robust container resting elegantly on a modern black metal stand. Dimensions (L: 30 inches, W: 15 inches, H: 24 inches)."
    },
    {
        "id": 56,
        "name": "AURICA (2-Shelf Wood Top)",
        "subtitle": "Elegant black metal stand with dual shelves",
        "img": "https://cdn.zyrosite.com/cdn-ecommerce/store_01K3333A5QDSV38A8MHDCPF29A/assets/b238b0ea-fb78-4507-8d16-fc0b05e3d0aa.png",
        "price": "Enquire",
        "tag": "bestseller",
        "description": "Modern plant stand, expertly crafted with a durable black metal frame and two spacious circular shelves in stylish wood tones. Dimensions: 30 inches high, 18 inches in diameter for each shelf."
    },
    {
        "id": 57,
        "name": "QUARA RING (Double Shelf)",
        "subtitle": "Elegant indoor plant holder with geometric design",
        "img": "https://cdn.zyrosite.com/cdn-ecommerce/store_01K3333A5QDSV38A8MHDCPF29A/assets/27a623ef-746d-410e-bfc1-dd9c8dc0ccf2.png",
        "price": "Enquire",
        "tag": "bestseller",
        "description": "Modern metal plant stand, featuring a sleek black finish and a striking geometric frame. Designed with double shelves. Dimensions: 24” x 12” x 30”."
    },
    {
        "id": 58,
        "name": "FLORENZA (Curved Yellow Shelf)",
        "subtitle": "Stylish multi-tier shelf for indoor plants",
        "img": "https://cdn.zyrosite.com/cdn-ecommerce/store_01K3333A5QDSV38A8MHDCPF29A/assets/8cf3c78a-3d2c-4a64-b7f9-83cf054bbfd7.jpg",
        "price": "Enquire",
        "tag": "new",
        "description": "Contemporary metal plant stand, black metal frame with an eye-catching curved silhouette and four vibrant yellow shelves. Dimensions: 1020 x 550 x 300."
    },
    {
        "id": 59,
        "name": "CYLORA (Green Trays)",
        "subtitle": "Stylish two-tier indoor planter display",
        "img": "https://cdn.zyrosite.com/cdn-ecommerce/store_01K3333A5QDSV38A8MHDCPF29A/assets/71bcdfe0-f8d1-4261-a1ab-e4d42dc09fb2.png",
        "price": "Enquire",
        "tag": "new",
        "description": "Modern plant stand, featuring a sleek black metal frame and two vibrant green trays. Dimensions: 24 inches high x 16 inches wide x 8 inches deep."
    },
    {
        "id": 60,
        "name": "ALTURA (4-Tier Wood Shelf)",
        "subtitle": "Stylish multi-level shelf for plants and décor",
        "img": "https://cdn.zyrosite.com/cdn-ecommerce/store_01K3333A5QDSV38A8MHDCPF29A/assets/fb56c73c-0471-4f60-9e69-cf282f2cf164.png",
        "price": "Enquire",
        "tag": "new",
        "description": "Modern tiered plant stand, featuring a striking black geometric metal frame and four spacious wooden shelves. Dimensions: 32\" in height, shelves 12\" x 8\"."
    },
    {
        "id": 61,
        "name": "PRISM (6-Pot Stand)",
        "subtitle": null,
        "img": "https://cdn.zyrosite.com/cdn-ecommerce/store_01K3333A5QDSV38A8MHDCPF29A/assets/05c33491-c53e-4998-bf6c-0aa9a1c976e3.png",
        "price": "Enquire",
        "tag": null,
        "description": "Enhanced Load Capacity – Industrial-strength frame holds up to 6 medium pots securely without bending. Dimensions: 1020 x 550 x 300."
    },
    {
        "id": 62,
        "name": "HAPPY NEST (Shelter)",
        "subtitle": null,
        "img": "https://cdn.zyrosite.com/cdn-ecommerce/store_01K3333A5QDSV38A8MHDCPF29A/assets/cb8024e1-209f-4ee3-a399-8ee50cea116c.png",
        "price": "Enquire",
        "tag": null,
        "description": "Shelter for multiple planters. Dimensions: 1000 x 600 x 300."
    },
    {
        "id": 63,
        "name": "VERTO (Wall Set)",
        "subtitle": null,
        "img": "https://cdn.zyrosite.com/cdn-ecommerce/store_01K3333A5QDSV38A8MHDCPF29A/assets/461eb1e9-cee5-4d4d-a8f1-7133c7e73023.png",
        "price": "Enquire",
        "tag": null,
        "description": "Planter stands put together to give your wall and Planter a unique look with multi colour options. Available in set of 3. Dimensions: 530 x 230 x 150."
    },
    {
        "id": 64,
        "name": "ORBIT (Bonsai Stand)",
        "subtitle": "Elegant indoor bonsai on a stylish golden stand",
        "img": "https://cdn.zyrosite.com/cdn-ecommerce/store_01K3333A5QDSV38A8MHDCPF29A/assets/f956a3bd-63e4-4aa0-99a2-ba7eb7138302.png",
        "price": "Enquire",
        "tag": "bestseller",
        "description": "Modern bonsai plant, artfully arranged in a sleek ribbed planter and showcased on a striking gold-toned circular metal stand. Compact size (12 inches tall and 8 inches wide)."
    },
    {
        "id": 65,
        "name": "ALTURA (Hot Launch)",
        "subtitle": "Elegant multi-tier shelf for indoor plants",
        "img": "https://cdn.zyrosite.com/cdn-ecommerce/store_01K3333A5QDSV38A8MHDCPF29A/assets/2cb15c80-43e8-4723-8cf9-ab769a9f6aff.jpg",
        "price": "Enquire",
        "tag": "hotlaunch",
        "description": "Modern vertical plant stand, expertly crafted with a striking combination of black metal and natural wood accents. Four roomy tiers. Dimensions: 47\" H x 18\" W x 10\" D."
    },
    {
        "id": 66,
        "name": "ZENVIRA (Multi-Tier)",
        "subtitle": "Elegant stand for displaying indoor plants",
        "img": "https://cdn.zyrosite.com/cdn-ecommerce/store_01K3333A5QDSV38A8MHDCPF29A/assets/05f770d0-1479-4817-8646-f02f5f946779.png",
        "price": "Enquire",
        "tag": "new",
        "description": "Modern multi-tier plant stand, featuring sturdy black metal frames paired with elegant cream-colored shelves. Dimensions: 30 in. (H) x 24 in. (W) x 10 in. (D)."
    },
    {
        "id": 67,
        "name": "Three-tier yellow metal plant stand",
        "subtitle": "Elegant display shelf for indoor plants",
        "img": "https://cdn.zyrosite.com/cdn-ecommerce/store_01K3333A5QDSV38A8MHDCPF29A/assets/12052eaf-fa38-4013-8454-ba1c9d0cce5b.jpg",
        "price": "Enquire",
        "tag": "new",
        "description": "Eye-catching three-tier yellow metal plant stand with three sturdy circular tiers set at varying heights. Dimensions: 32 inches (height) x 20 inches (width) x 10 inches (depth)."
    },
    {
        "id": 68,
        "name": "Modern Multi-Tier Plant Stand",
        "subtitle": "Stylish black display rack for indoor and outdoor plants",
        "img": "https://cdn.zyrosite.com/cdn-ecommerce/store_01K3333A5QDSV38A8MHDCPF29A/assets/f4602f07-b953-4689-ade8-bcce934267c3.jpg",
        "price": "Enquire",
        "tag": "bestseller",
        "description": "Modern, multi-tier plant stand in sleek black. Five sturdy shelves at varying heights. Dimensions: 31 inches high by 23 inches wide."
    },
    {
        "id": 69,
        "name": "PLANTERRA (House-shaped Shelf)",
        "subtitle": "Stylish shelving unit for plants and decor",
        "img": "https://cdn.zyrosite.com/cdn-ecommerce/store_01K3333A5QDSV38A8MHDCPF29A/assets/12b88a47-013c-4db7-acd5-4ab453eaa9ae.jpg",
        "price": "Enquire",
        "tag": "bestseller",
        "description": "Modern house-shaped plant shelf with three shelves, black metal frame, and minimalist beige shelves. Dimensions: 35\" tall by 20\" wide with 8\" deep shelves."
    },
    {
        "id": 70,
        "name": "House-shaped metal shelf unit",
        "subtitle": "Modern decorative shelving for plants and storage",
        "img": "https://cdn.zyrosite.com/cdn-ecommerce/store_01K3333A5QDSV38A8MHDCPF29A%2Fassets%2F632c506d-a848-4bb3-8520-dbe1e85170bb.jpg",
        "price": "Enquire",
        "tag": "bestseller",
        "description": "Stylish house-shaped metal shelf unit in a chic matte black finish. Features multiple generously sized shelves. Dimensions: 30\" W x 48\" H x 10\" D."
    },
    {
        "id": 71,
        "name": "ZAFIRA (Geometric Shelf)",
        "subtitle": "Modern display shelf for indoor plants",
        "img": "https://cdn.zyrosite.com/cdn-ecommerce/store_01K3333A5QDSV38A8MHDCPF29A/assets/817d9239-1323-4045-8b72-8953d23d15a4.png",
        "price": "Enquire",
        "tag": "bestseller",
        "description": "Stunning geometric metal plant stand with an eye-catching contemporary design and multiple spacious shelves. Dimensions: 30'' H x 20'' W x 10'' D."
    },
    {
        "id": 72,
        "name": "AURICA (2-Shelf Black)",
        "subtitle": "Stylish two-tier display for your favorite plants",
        "img": "https://cdn.zyrosite.com/cdn-ecommerce/store_01K3333A5QDSV38A8MHDCPF29A/assets/36f16118-7f08-4842-ada1-f43931775614.jpg",
        "price": "Enquire",
        "tag": "bestseller",
        "description": "Modern metal plant stand with a sleek black powder-coated frame and two sturdy shelves. Dimensions: 24 inches tall and 16 inches wide."
    },
    {
        "id": 73,
        "name": "SUNBEAM CAGE (Yellow Stand)",
        "subtitle": "Modern decorative plant for indoor or outdoor spaces",
        "img": "https://cdn.zyrosite.com/cdn-ecommerce/store_01K3333A5QDSV38A8MHDCPF29A/assets/caa4f2a8-9774-41ab-9fc6-c6be39bb5d8e.png",
        "price": "Enquire",
        "tag": "new",
        "description": "Vibrant snake plant in a striking yellow metal stand. Plant height 12–15 inches, stand height 10 inches."
    },
    {
        "id": 74,
        "name": "Modern Black Plant Stand (2-Tier)",
        "subtitle": "Stylish two-tier display shelf for plants",
        "img": "https://cdn.zyrosite.com/cdn-ecommerce/store_01K3333A5QDSV38A8MHDCPF29A/assets/e20d80a6-a124-44c5-8bcb-66785331992d.jpg",
        "price": "Enquire",
        "tag": "new",
        "description": "Modern black plant stand, expertly crafted for both style and strength. Contemporary two-tier design. Dimensions: 24” H x 12” W x 12” D."
    },
    {
        "id": 75,
        "name": "CIRCA BLOOM (7-Shelf Yellow)",
        "subtitle": "Stylish indoor plant holder with seven display shelves",
        "img": "https://cdn.zyrosite.com/cdn-ecommerce/store_01K3333A5QDSV38A8MHDCPF29A/assets/76a3851a-cf53-4c34-a705-34a83e4a9322.jpg",
        "price": "Enquire",
        "tag": "new",
        "description": "Modern multi-tier metal plant stand. Designed with seven spacious golden-yellow shelves on a durable black metal frame. Approximate size: 39 inches tall by 28 inches wide and 8 inches deep."
    }
];


// ----------------------------
// FINAL EXPORTED OBJECT
// ----------------------------
export const PRODUCT_CATEGORIES = {

    sofas: [
        // { id: 1001, name: "Elegant Fabric Sofa", img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=80", price: "₹45,000", tag: "new" },
        // { id: 1002, name: "Sofa Set", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80", price: "₹58,000", tag: "bestseller" },
        // { id: 1003, name: "L-Shaped Corner Sofa", img: "https://plus.unsplash.com/premium_photo-1676321688612-4451a8721435?auto=format&fit=crop&w=1200&q=80", price: "₹69,000", tag: "discount" },
        // { id: 1004, name: "Recliner Chair", img: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80", price: "₹35,000" },
        // { id: 1005, name: "Classic Leather Sofa", img: "https://images.unsplash.com/photo-1499914485622-a88fac53634b?auto=format&fit=crop&w=1200&q=80", price: "₹78,000", tag: "premium" },
        // { id: 1006, name: "Minimalist Modern Sofa", img: "https://images.unsplash.com/photo-1519974719765-e6559eac2575?auto=format&fit=crop&w=1200&q=80", price: "₹61,500", tag: "compact" },
        // { id: 1007, name: "Velvet Tufted Sofa", img: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&q=80", price: "₹87,000", tag: "luxury" },
        // { id: 1008, name: "Convertible Sleeper Sofa", img: "https://images.unsplash.com/photo-1503389152951-9c3d70fea4c2?auto=format&fit=crop&w=1200&q=80", price: "₹72,500", tag: "best value" },
        // { id: 1009, name: "Retro Print Sofa", img: "https://images.unsplash.com/photo-1515674447561-abe3d1fd3248?auto=format&fit=crop&w=1200&q=80", price: "₹49,999", tag: "retro" },
        // { id: 1010, name: "Oversized Sectional", img: "https://images.unsplash.com/photo-1549187774-b4e9b0445b06?auto=format&fit=crop&w=1200&q=80", price: "₹99,000", tag: "family" },
        // { id: 1011, name: "Scandinavian Sofa", img: "https://images.unsplash.com/photo-1524758620432-1bfa98fdcafc?auto=format&fit=crop&w=1200&q=80", price: "₹65,000" },
        // { id: 1012, name: "Navy Blue Loveseat", img: "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=1200&q=80", price: "₹44,000", tag: "new" },
        // { id: 1013, name: "Contemporary Three-Seater", img: "https://images.unsplash.com/photo-1524758620432-1e8b2e6e0a00?auto=format&fit=crop&w=1200&q=80", price: "₹70,000" },
        // { id: 1014, name: "Luxury Italian Recliner", img: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=1200&q=80", price: "₹1,20,000", tag: "imported" },
        // { id: 1015, name: "Grey Linen Sectional", img: "https://images.unsplash.com/photo-1475855581690-80accde3ae2e?auto=format&fit=crop&w=1200&q=80", price: "₹68,000", tag: "bestseller" },
        // { id: 1016, name: "Urban Studio Sofa", img: "https://images.unsplash.com/photo-1533777857889-4be7b0417628?auto=format&fit=crop&w=1200&q=80", price: "₹56,000" }
    ].concat(VARYA_CHAIRS_AND_SOFAS),

    // beds: [
    //     { id: 1101, name: "Queen Size Bed", img: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80", price: "₹52,000", tag: "new" },
    //     { id: 1102, name: "King Size Bed", img: "https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba?auto=format&fit=crop&w=1200&q=80", price: "₹68,000", tag: "bestseller" },
    //     { id: 1103, name: "Wooden Bed Frame", img: "https://plus.unsplash.com/premium_photo-1661698951100-064e4ae229fd?auto=format&fit=crop&w=1200&q=80", price: "₹55,000" },
    //     { id: 1104, name: "Storage Bed", img: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=80", price: "₹63,000", tag: "popular" },
    //     { id: 1105, name: "Modern Platform Bed", img: "https://images.unsplash.com/photo-1520880867055-1e30d1cb001c?auto=format&fit=crop&w=1200&q=80", price: "₹59,000" },
    //     { id: 1106, name: "Pine Double Bed", img: "https://images.unsplash.com/photo-1517154421773-0527c7904caa?auto=format&fit=crop&w=1200&q=80", price: "₹39,900", tag: "budget" },
    //     { id: 1107, name: "Kids' Storage Bunk Bed", img: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1200&q=80", price: "₹45,000", tag: "kids" },
    //     { id: 1108, name: "Rustic Wooden Bed", img: "https://images.unsplash.com/photo-1506104489822-cf7d3f1f7c31?auto=format&fit=crop&w=1200&q=80", price: "₹58,400" },
    //     { id: 1109, name: "Palace Style King Bed", img: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=1200&q=80", price: "₹90,000", tag: "premium" },
    //     { id: 1110, name: "Sleek Minimalist Bed", img: "https://images.unsplash.com/photo-1524952349101-281b6e70f0ef?auto=format&fit=crop&w=1200&q=80", price: "₹44,400" },
    //     { id: 1111, name: "Daybed with Trundle", img: "https://images.unsplash.com/photo-1556911220-e15b29be8c61?auto=format&fit=crop&w=1200&q=80", price: "₹53,200", tag: "bestseller" },
    //     { id: 1112, name: "Classic Four-Poster", img: "https://images.unsplash.com/photo-1460518451285-97b6aa326961?auto=format&fit=crop&w=1200&q=80", price: "₹75,000" },
    //     { id: 1113, name: "Contemporary Headboard Bed", img: "https://images.unsplash.com/photo-1519120126474-1ca2ecb60704?auto=format&fit=crop&w=1200&q=80", price: "₹67,700" },
    //     { id: 1114, name: "Canopy Bed", img: "https://images.unsplash.com/photo-1467348733814-f93fc480bac6?auto=format&fit=crop&w=1200&q=80", price: "₹82,000", tag: "elegant" },
    //     { id: 1115, name: "Tufted Back Panel Bed", img: "https://images.unsplash.com/photo-1508704019880-5c8cfc69cdb7?auto=format&fit=crop&w=1200&q=80", price: "₹61,000" }
    // ],

    // dining: [
    //     { id: 1201, name: "4 Seater Dining Table", img: "https://images.unsplash.com/photo-1635700698888-a659f411d7c2?auto=format&fit=crop&w=1200&q=80", price: "₹38,000", tag: "new" },
    //     { id: 1202, name: "Wooden Dining Table", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80", price: "₹42,000", tag: "bestseller" },
    //     { id: 1203, name: "Glass Top Dining Set", img: "https://images.unsplash.com/photo-1604578762246-41134e37f9cc?auto=format&fit=crop&w=1200&q=80", price: "₹45,000", tag: "discount" },
    //     { id: 1204, name: "Marble Dining Table", img: "https://images.unsplash.com/photo-1482062364825-616fd23b8fc1?auto=format&fit=crop&w=1200&q=80", price: "₹70,000" },
    //     { id: 1205, name: "Round Dining Set", img: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=1200&q=80", price: "₹36,000" },
    //     { id: 1206, name: "Compact Breakfast Table", img: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=1200&q=80", price: "₹24,000", tag: "compact" },
    //     { id: 1207, name: "Six Seater Classic Set", img: "https://images.unsplash.com/photo-1518276486112-5cb27e377251?auto=format&fit=crop&w=1200&q=80", price: "₹52,000" },
    //     { id: 1208, name: "Vintage Dining Table", img: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=1200&q=80", price: "₹43,500", tag: "retro" },
    //     { id: 1209, name: "Oval Dining Table", img: "https://images.unsplash.com/photo-1481277542470-605612bd2d61?auto=format&fit=crop&w=1200&q=80", price: "₹40,700" },
    //     { id: 1210, name: "Farmhouse Dining Set", img: "https://images.unsplash.com/photo-1461585938366-c1b5b9b13d40?auto=format&fit=crop&w=1200&q=80", price: "₹48,900", tag: "best value" },
    //     { id: 1211, name: "Industrial Dining Table", img: "https://images.unsplash.com/photo-1465101178521-c1a9136a0011?auto=format&fit=crop&w=1200&q=80", price: "₹51,200" },
    //     { id: 1212, name: "Bench Dining Set", img: "https://images.unsplash.com/photo-1468421870903-4df1664ac249?auto=format&fit=crop&w=1200&q=80", price: "₹42,700" },
    //     { id: 1213, name: "Minimalist Dining Set", img: "https://images.unsplash.com/photo-1449247613801-ab06418e2861?auto=format&fit=crop&w=1200&q=80", price: "₹37,200" },
    //     { id: 1214, name: "Expandable Table Set", img: "https://images.unsplash.com/photo-1475529009446-9503c2d0b067?auto=format&fit=crop&w=1200&q=80", price: "₹56,500", tag: "new" },
    //     { id: 1215, name: "Two-tone Dining Table", img: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=1200&q=80", price: "₹40,000" }
    // ],

    wardrobes: [
        // { id: 1301, name: "Sliding Door Wardrobe", img: "https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=1200&q=80", price: "₹48,000" },
        // { id: 1302, name: "Wooden Wardrobe", img: "https://images.unsplash.com/photo-1604578762246-41134e37f9cc?auto=format&fit=crop&w=1200&q=80", price: "₹53,000", tag: "bestseller" },
        // { id: 1303, name: "Mirrored Wardrobe", img: "https://images.unsplash.com/photo-1424746219973-8fe3bd07d8f3?auto=format&fit=crop&w=1200&q=80", price: "₹58,000", tag: "new" },
        // { id: 1304, name: "Double Door Wardrobe", img: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=1200&q=80", price: "₹47,200" },
        // { id: 1305, name: "Open Shelf Wardrobe", img: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=80", price: "₹39,999", tag: "budget" },
        // { id: 1306, name: "Kids' Room Closet", img: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&q=80", price: "₹41,900" },
        // { id: 1307, name: "Classic Oak Wardrobe", img: "https://images.unsplash.com/photo-1556911220-e15b29be8c61?auto=format&fit=crop&w=1200&q=80", price: "₹55,000" },
        // { id: 1308, name: "White Glossy Wardrobe", img: "https://images.unsplash.com/photo-1524758620432-1bfa98fdcafc?auto=format&fit=crop&w=1200&q=80", price: "₹52,500", tag: "contemporary" },
        // { id: 1309, name: "Walk-in Closet", img: "https://images.unsplash.com/photo-1482062364825-616fd23b8fc1?auto=format&fit=crop&w=1200&q=80", price: "₹95,000" },
        // { id: 1310, name: "Glass Panel Wardrobe", img: "https://images.unsplash.com/photo-1524952349101-281b6e70f0ef?auto=format&fit=crop&w=1200&q=80", price: "₹62,000", tag: "modern" },
        // { id: 1311, name: "Compact Cupboard", img: "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=1200&q=80", price: "₹35,500" },
        // { id: 1312, name: "Vintage Armoire", img: "https://images.unsplash.com/photo-1519120126474-1ca2ecb60704?auto=format&fit=crop&w=1200&q=80", price: "₹63,700" },
        // { id: 1313, name: "Three-Door Wardrobe", img: "https://images.unsplash.com/photo-1520880867055-1e30d1cb001c?auto=format&fit=crop&w=1200&q=80", price: "₹50,900" },
        // { id: 1314, name: "Corner Wardrobe", img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80", price: "₹46,600" }
    ].concat(VARYA_STORAGE_CABINETS),

    tables: [
        // { id: 1401, name: "Coffee Table", img: "https://images.unsplash.com/photo-1619911013257-8f1fbc919fc9?auto=format&fit=crop&w=1200&q=80", price: "₹19,000", tag: "new" },
        // { id: 1402, name: "Office Desk", img: "https://images.unsplash.com/photo-1571624436279-b272aff752b5?auto=format&fit=crop&w=1200&q=80", price: "₹29,000" },
        // { id: 1403, name: "Side Table", img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80", price: "₹13,000", tag: "trending" },
        // { id: 1404, name: "Study Table", img: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&q=80", price: "₹24,000" },
        // { id: 1405, name: "Marble Top Coffee Table", img: "https://images.unsplash.com/photo-1519120126474-1ca2ecb60704?auto=format&fit=crop&w=1200&q=80", price: "₹27,500", tag: "premium" },
        // { id: 1406, name: "Multipurpose Console Table", img: "https://images.unsplash.com/photo-1515674447561-abe3d1fd3248?auto=format&fit=crop&w=1200&q=80", price: "₹18,000" },
        // { id: 1407, name: "Retro Nesting Tables", img: "https://images.unsplash.com/photo-1517154421773-0527c7904caa?auto=format&fit=crop&w=1200&q=80", price: "₹14,500" },
        // { id: 1408, name: "Minimalist Center Table", img: "https://images.unsplash.com/photo-1464109314735-c172381f5eb7?auto=format&fit=crop&w=1200&q=80", price: "₹17,800" },
        // { id: 1409, name: "Scandinavian Side Table", img: "https://images.unsplash.com/photo-1503389152951-9c3d70fea4c2?auto=format&fit=crop&w=1200&q=80", price: "₹16,600", tag: "bestseller" },
        // { id: 1410, name: "Designer End Table", img: "https://images.unsplash.com/photo-1518276486112-5cb27e377251?auto=format&fit=crop&w=1200&q=80", price: "₹23,500" },
        // { id: 1411, name: "Outdoor Patio Table", img: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=1200&q=80", price: "₹29,200" },
        // { id: 1412, name: "Artisan Crafted Table", img: "https://images.unsplash.com/photo-1449247613801-ab06418e2861?auto=format&fit=crop&w=1200&q=80", price: "₹34,700" },
        // { id: 1413, name: "Expandable Dining Table", img: "https://images.unsplash.com/photo-1475529009446-9503c2d0b067?auto=format&fit=crop&w=1200&q=80", price: "₹43,000" },
        // { id: 1414, name: "Folding Wall Table", img: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=1200&q=80", price: "₹12,900" }
    ].concat(PLANTERA_SIDE_TABLE),

    // ---------------------------------------------------------
    // PLANT STANDS — IDs remain EXACTLY as provided (1–49)
    // Varya Plant Stands appended with IDs 50+
    // ---------------------------------------------------------

    plantstands: [
        // { id: 1, name: "Cylora", img: "/products/1.jpeg", tag: "new", description: "Cylora blends natural motifs with contemporary design to create an elegant accent for home and office.", dimensions: "700 x 300 x 300 MM" },
        // { id: 2, name: "Linea", img: "/products/2.jpeg", tag: "premium", description: "Linea is a thoughtfully designed home decor item that balances form and function for modern interiors.", dimensions: "750 x 550 x 275 MM" },
        // { id: 3, name: "Hanging Garden", img: "/products/3.jpeg", tag: "bestseller", description: "Hanging Garden is a stylish planter/display piece designed to showcase greenery indoors with a compact, modern footprint.", dimensions: "300 x 270 x 110 MM" },
        // { id: 4, name: "Sunbeam", img: "/products/4.jpeg", tag: "premium", description: "Sunbeam is a bright, decorative piece that adds warmth and visual interest to interiors.", dimensions: "600 x 400 x 400 MM" },
        // { id: 5, name: "Altura", img: "/products/5.jpeg", tag: "bestseller", description: "Altura is a thoughtfully designed home decor item that balances form and function for modern interiors.", dimensions: "1700 x 300 x 300 MM" },
        // { id: 6, name: "Plantera", img: "/products/6.jpeg", tag: "new", description: "Plantera is a stylish planter/display piece designed to showcase greenery indoors with a compact, modern footprint.", dimensions: "650 x 300 x 250 MM" },
        // { id: 7, name: "Hanging Garden (Variant 1)", img: "/products/7.jpeg", tag: "new", description: "Hanging Garden (Variant 1) is a stylish planter/display piece designed to showcase greenery indoors with a compact, modern footprint.", dimensions: "500 x 200 x 200 MM" },
        // { id: 8, name: "Hanging Garden (Variant 2)", img: "/products/8.jpeg", tag: "bestseller", description: "Hanging Garden (Variant 2) is a stylish planter/display piece designed to showcase greenery indoors with a compact, modern footprint.", dimensions: "350 x 200 x 200 MM" },
        // { id: 9, name: "Sunny", img: "/products/9.jpeg", tag: "new", description: "Sunny is a bright, decorative piece that adds warmth and visual interest to interiors.", dimensions: "1000 x 750 x 150 MM" },
        // { id: 10, name: "Iron Sphere", img: "/products/10.jpeg", tag: "luxury", description: "Iron Sphere is a durable metal accent piece that brings industrial-chic character to living spaces and patios.", dimensions: "300 x 150 MM" },
        // { id: 11, name: "Verdant Rise", img: "/products/11.jpeg", tag: "luxury", description: "Verdant Rise is a stylish planter/display piece designed to showcase greenery indoors with a compact, modern footprint.", dimensions: "500 x 250 x 200 MM" },
        // { id: 12, name: "Vistaz", img: "/products/12.jpeg", tag: "luxury", description: "Vistaz is a geometric decorative element designed to be a focal point with clean lines and sculptural form.", dimensions: "550 x 550 x 150 MM" },
        // { id: 13, name: "Green Perch", img: "/products/13.jpeg", tag: "luxury", description: "Green Perch is a stylish planter/display piece designed to showcase greenery indoors with a compact, modern footprint.", dimensions: "800 x 300 x 250 MM" },
        // { id: 14, name: "Leaf & Loom", img: "/products/14.jpeg", tag: "luxury", description: "Leaf & Loom is a stylish planter/display piece designed to showcase greenery indoors with a compact, modern footprint.", dimensions: "600 x 500 x 170 MM" },
        // { id: 15, name: "Flora Frame", img: "/products/15.jpeg", tag: "premium", description: "Flora Frame is a stylish planter/display piece designed to showcase greenery indoors with a compact, modern footprint.", dimensions: "300 x 200 x 200 MM" },
        // { id: 16, name: "Grow Station", img: "/products/16.jpeg", tag: "premium", description: "Grow Station is a thoughtfully designed home decor item that balances form and function for modern interiors.", dimensions: "650 x 500 x 450 MM" },
        // { id: 17, name: "Stand Up & Grow", img: "/products/17.jpeg", tag: "premium", description: "Stand Up & Grow is a functional stand that elevates plants or decor, built for sturdiness and minimalist style.", dimensions: "700 x 650 x 250 MM" },
        // { id: 18, name: "Nature Stage 1", img: "/products/18.jpeg", tag: "new", description: "Nature Stage 1 is a functional stand that elevates plants or decor, built for sturdiness and minimalist style.", dimensions: "900 x 180 x 250 MM" },
        // { id: 19, name: "Nature Stage 2", img: "/products/19.jpeg", tag: "premium", description: "Nature Stage 2 is a functional stand that elevates plants or decor, built for sturdiness and minimalist style.", dimensions: "900 x 400 x 500 MM" },
        // { id: 20, name: "Purely Metal", img: "/products/20.jpeg", tag: "luxury", description: "Purely Metal is a durable metal accent piece that brings industrial-chic character to living spaces and patios.", dimensions: "850 x 350 x 250 MM" },
        // { id: 21, name: "Iron Haven", img: "/products/21.jpeg", tag: "premium", description: "Iron Haven is a durable metal accent piece that brings industrial-chic character to living spaces and patios.", dimensions: "1200 x 250 x 250 MM" },
        // { id: 22, name: "Steel Scape", img: "/products/22.jpeg", tag: "luxury", description: "Steel Scape is a durable metal accent piece that brings industrial-chic character to living spaces and patios.", dimensions: "1200 x 700 x 250 MM" },
        // { id: 23, name: "Steel Canvas", img: "/products/23.jpeg", tag: "bestseller", description: "Steel Canvas is a durable metal accent piece that brings industrial-chic character to living spaces and patios.", dimensions: "1200 x 700 x 300 MM" },
        // { id: 24, name: "Fern & Steel", img: "/products/24.jpeg", tag: "premium", description: "Fern & Steel is a durable metal accent piece that brings industrial-chic character to living spaces and patios.", dimensions: "750 x 350 x 250 MM" },
        // { id: 25, name: "Metal Muse", img: "/products/25.jpeg", tag: "luxury", description: "Metal Muse is a durable metal accent piece that brings industrial-chic character to living spaces and patios.", dimensions: "750 x 300 x 300 MM" },
        // { id: 26, name: "Nature Stage 3", img: "/products/26.jpeg", tag: "premium", description: "Nature Stage 3 is a functional stand that elevates plants or decor, built for sturdiness and minimalist style.", dimensions: "900 x 650 x 750 MM" },
        // { id: 27, name: "Triangle Stand", img: "/products/27.jpeg", tag: "premium", description: "Triangle Stand is a functional stand that elevates plants or decor, built for sturdiness and minimalist style.", dimensions: "1230 x 900 x 280 MM" },
        // { id: 28, name: "Eco Elevate", img: "/products/28.jpeg", tag: "luxury", description: "Eco Elevate is a functional stand that elevates plants or decor, built for sturdiness and minimalist style.", dimensions: "1380 x 600 x 350 MM" },
        // { id: 29, name: "Sprout Step", img: "/products/29.jpeg", tag: "bestseller", description: "Sprout Step is a functional stand that elevates plants or decor, built for sturdiness and minimalist style.", dimensions: "1550 x 400 x 250 MM" },
        // { id: 30, name: "Pure Scape", img: "/products/30.jpeg", tag: "bestseller", description: "Pure Scape is a thoughtfully designed home decor item that balances form and function for modern interiors.", dimensions: "750 x 250 x 250 MM" },
        // { id: 31, name: "Apex Holder", img: "/products/31.jpeg", tag: "new", description: "Apex Holder is a functional stand that elevates plants or decor, built for sturdiness and minimalist style.", dimensions: "750 x 250 x 250 MM" },
        // { id: 32, name: "Half Moon", img: "/products/32.jpeg", tag: "new", description: "Half Moon is a thoughtfully designed home decor item that balances form and function for modern interiors.", dimensions: "750 x 500 x 300 MM" },
        // { id: 33, name: "Prism", img: "/products/33.jpeg", tag: "bestseller", description: "Prism is a bright, decorative piece that adds warmth and visual interest to interiors.", dimensions: "1100 x 1000 x 250 MM" },
        // { id: 34, name: "Happy Nest", img: "/products/34.jpeg", tag: "luxury", description: "Happy Nest is a cozy furniture-style piece crafted for comfort and a modern aesthetic.", dimensions: "1000 x 600 x 300 MM" },
        // { id: 35, name: "Bloom (Set of 3)", img: "/products/35.jpeg", tag: "premium", description: "Bloom (Set of 3) is a stylish planter/display piece designed to showcase greenery indoors with a compact, modern footprint.", dimensions: ["400 x 400 MM", "450 x 450 MM", "500 x 500 MM"] },
        // { id: 36, name: "Verto (Set of 3)", img: "/products/36.jpeg", tag: "bestseller", description: "Verto (Set of 3) is a stylish planter/display piece designed to showcase greenery indoors with a compact, modern footprint.", dimensions: ["500 x 260 x 125 MM", "470 x 230 x 125 MM", "440 x 200 x 125 MM"] },
        // { id: 37, name: "Quara Ring", img: "/products/37.jpeg", tag: "premium", description: "Quara Ring is a geometric decorative element designed to be a focal point with clean lines and sculptural form.", dimensions: "600 x 250 x 250 MM" },
        // { id: 38, name: "Orbit", img: "/products/38.jpeg", tag: "new", description: "Orbit is a bright, decorative piece that adds warmth and visual interest to interiors.", dimensions: "750 x 300 x 300 MM" },
        // { id: 39, name: "Aurica", img: "/products/39.jpeg", tag: "luxury", description: "Aurica is a bright, decorative piece that adds warmth and visual interest to interiors.", dimensions: "650 x 250 x 250 MM" },
        // { id: 40, name: "Rooted Metal", img: "/products/40.jpeg", tag: "premium", description: "Rooted Metal is a durable metal accent piece that brings industrial-chic character to living spaces and patios.", dimensions: "300 x 550 x 330 MM" },
        // { id: 41, name: "Elevate", img: "/products/41.jpeg", tag: "bestseller", description: "Elevate is a functional stand that elevates plants or decor, built for sturdiness and minimalist style.", dimensions: "750 x 250 x 250 MM" },
        // { id: 42, name: "Matrix", img: "/products/42.jpeg", tag: "bestseller", description: "Matrix is a geometric decorative element designed to be a focal point with clean lines and sculptural form.", dimensions: "580 x 580 x 150 MM" },
        // { id: 43, name: "Regal", img: "/products/43.jpeg", tag: "luxury", description: "Regal is a thoughtfully designed home decor item that balances form and function for modern interiors.", dimensions: "300 x 300 x 175 MM" },
        // { id: 44, name: "Circa Bloom", img: "/products/44.jpeg", tag: "bestseller", description: "Circa Bloom is a stylish planter/display piece designed to showcase greenery indoors with a compact, modern footprint.", dimensions: "1200 x 650 x 250 MM" },
        // { id: 45, name: "Florenza", img: "/products/45.jpeg", tag: "luxury", description: "Florenza blends natural motifs with contemporary design to create an elegant accent for home and office.", dimensions: "1000 x 550 x 300 MM" },
        // { id: 46, name: "Elva", img: "/products/46.jpeg", tag: "premium", description: "Elva is a thoughtfully designed home decor item that balances form and function for modern interiors.", dimensions: "1700 x 1000 x 600 MM" },
        // { id: 47, name: "Zafira", img: "/products/47.jpeg", tag: "luxury", description: "Zafira is a thoughtfully designed home decor item that balances form and function for modern interiors.", dimensions: "1000 x 650 x 250 MM" },
        // { id: 48, name: "Arrow Bow", img: "/products/48.jpeg", tag: "bestseller", description: "Arrow Bow is a thoughtfully designed home decor item that balances form and function for modern interiors.", dimensions: "1000 x 750 x 250 MM" },
        // { id: 49, name: "Zenvira (Set of 3)", img: "/products/49.jpeg", tag: "bestseller", description: "Zenvira (Set of 3) is a thoughtfully designed home decor item that balances form and function for modern interiors.", dimensions: ["800 x 300 x 240 MM", "650 x 300 x 240 MM", "500 x 300 x 240 MM"] }
    ].concat(VARYA_PLANTSTANDS_FINAL)
};


// ----------------------------
// FLATTEN ALL PRODUCTS
// ----------------------------
export const ALL_PRODUCTS = Object.entries(PRODUCT_CATEGORIES).flatMap(
    ([category, items]) =>
        items.map((item) => ({
            ...item,
            category
        }))
);