let nobelImages = [
    "gallery/n1.png",
    "gallery/n2.jpg",
    "gallery/n3.jpg",
    "gallery/n4.jpg",
    "gallery/n5.jpg",
    "gallery/n6.jpg",
    "gallery/n7.jpg",
    "gallery/n8.jpeg",
    "gallery/n9.jpg",
    "gallery/cere1.jpg",
    "gallery/cere2.jpg",
    "gallery/cere3.jpg",
    "gallery/cere4.jpg",
    "gallery/cere5.jpg"
];
let nobelCaptions = [
    "Honouring remarkable contributions to humanity and knowledge.",
    "The vision that established the Nobel Prize.",
    "Recognizing candidates for outstanding achievements worldwide.",
    "Celebrating excellence across different fields of achievement.",
    "The beginning of a prestigious global tradition.",
    "Celebrating the remarkable Nobel laureates of 2026.",
    "A symbol of outstanding achievement and recognition.",
    "Six fields celebrating exceptional human contributions.",
    "Exploring the Nobel Prize and its legacy.",
    "A memorable moment from the 2026 ceremony.",
    "Honouring excellence on the Nobel stage.",
    "A glimpse into the grand celebration.",
    "Celebrating achievements that inspire future generations.",
    "An unforgettable moment of recognition and honour."
];
let salamImages = [
    "gallery/d1.jpg",
    "gallery/d2.jpg",
    "gallery/d3.jpg",
    "gallery/d4.jpg",
    "gallery/d5.jpg",
    "gallery/d6.jpg",
    "gallery/d7.jpg",
    "gallery/book1.jpg",
    "gallery/book2.jpg",
    "gallery/book3.jpg",
    "gallery/book4.jpg",
    "gallery/book5.png"
];
let salamCaptions = [
    "A distinguished physicist and Nobel Prize laureate.",
    "Sharing knowledge and inspiring future scientists.",
    "Guiding students through the world of physics.",
    "Exploring theoretical physics and scientific concepts.",
    "Building a global centre for scientific research.",
    "Establishing a vision for international scientific collaboration.",
    "Beginning an influential academic journey at Cambridge.",
    "Developing his passion for theoretical physics.",
    "Scientific knowledge preserved through written works.",
    "Exploring physics through scholarly publications.",
    "Sharing scientific ideas with the academic world.",
    "A lasting contribution to scientific literature."
];
let scienceImages = [
    "gallery/s1.jpg",
    "gallery/s2.jpg",
    "gallery/s3.jpg",
    "gallery/s4.jpg",
    "gallery/s5.jpg"
];
let scienceCaptions = [
    "Unifying electromagnetic and weak nuclear interactions.",
    "Fundamental particles associated with the weak interaction.",
    "Exploring fundamental particles and their interactions.",
    "Investigating the properties and behaviour of neutrinos.",
    "Mathematical ideas explaining the fundamental laws of nature."
];
let laureateImages = [
    "gallery/physics.jpg",
    "gallery/peace.jpg",
    "gallery/literature.jpg",
    "gallery/med1.jpg",
    "gallery/med2.jpg",
    "gallery/med3.jpg",
    "gallery/eco1.jpg",
    "gallery/eco2.jpeg",
    "gallery/chem1.jpg",
    "gallery/chem2.jpg"
];
let laureateCaptions = [
    "Celebrating outstanding discoveries in physical sciences.",
    "Promoting peace, unity and global understanding.",
    "Honouring remarkable contributions to world literature.",
    "Advancing human health through scientific discoveries.",
    "Recognizing breakthroughs in medical research and treatment.",
    "Celebrating achievements in human health and medicine.",
    "Understanding economies through research and innovation.",
    "Recognizing contributions to economic sciences.",
    "Exploring matter through remarkable chemical discoveries.",
    "Advancing science through chemical research and innovation."
];

let galleryContainer = document.getElementById("gallery-container");

galleryContainer.innerHTML += `
    <h2 class="gallery-heading">The Nobel Prize</h2>
    <div class="gallery-grid" id="nobel-gallery"></div>
`;

nobelImages.forEach(function(image, index) {
    document.getElementById("nobel-gallery").innerHTML += `
        <div class="gallery-card">
            <img src="${image}" alt="Nobel Prize">
            <div class="gallery-caption">
                <p>${nobelCaptions[index]}</p>
            </div>
        </div>
    `;
});
galleryContainer.innerHTML += `
    <h2 class="gallery-heading">Dr. Abdus Salam</h2>
    <div class="gallery-grid" id="salam-gallery"></div>
`;

salamImages.forEach(function(image, index) {
    document.getElementById("salam-gallery").innerHTML += `
        <div class="gallery-card">
            <img src="${image}" alt="Dr. Abdus Salam">
            <div class="gallery-caption">
                <p>${salamCaptions[index]}</p>
            </div>
        </div>
    `;
});
galleryContainer.innerHTML += `
    <h2 class="gallery-heading">Science & Discoveries</h2>
    <div class="gallery-grid" id="science-gallery"></div>
`;

scienceImages.forEach(function(image, index) {
    document.getElementById("science-gallery").innerHTML += `
        <div class="gallery-card">
            <img src="${image}" alt="Scientific Discoveries">
            <div class="gallery-caption">
                <p>${scienceCaptions[index]}</p>
            </div>
        </div>
    `;
});
galleryContainer.innerHTML += `
    <h2 class="gallery-heading">Other Nobel Laureates 2026</h2>
    <div class="gallery-grid" id="laureate-gallery"></div>
`;

laureateImages.forEach(function(image, index) {
    document.getElementById("laureate-gallery").innerHTML += `
        <div class="gallery-card">
            <img src="${image}" alt="Nobel Laureate">
            <div class="gallery-caption">
                <p>${laureateCaptions[index]}</p>
            </div>
        </div>
    `;
});





