window.LS3D = window.LS3D || {};

LS3D.State = {
    room: "apartment",
    size: "standard",
    floorPattern: "planks",
    wallPattern: "smooth",
    wall: "#F2ECE1",
    floor: "#C8A984",
    accent: "#DDD5C7",
    trim: "#4A3525",
    mood: "daylight",
    modules: {
        media: true,
        center: true,
        rug: true,
        plants: true
    },
    rotY: 0.68,
    rotX: 0.96,
    zoom: 1.0,
    sizes: {
        compact: { span: 4.8, label: "10 × 12 ft (Compact)" },
        standard: { span: 6.0, label: "14 × 18 ft (2/3 BHK)" },
        villa: { span: 7.4, label: "20 × 24 ft (Villa)" }
    },
    labels: {
        apartment: "Full 2/3 BHK Cutaway",
        living: "Living Lounge",
        bedroom: "Master Suite",
        kitchen: "Modular Kitchen"
    }
};
