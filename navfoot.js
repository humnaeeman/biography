document.getElementById("navbar").innerHTML = `
    <a href="index.html" class="logo">
        <img src="images/logo.png" width="200px" alt="">
    </a>
    <button class="navbar-toggler" type="button"
    data-bs-toggle="collapse" data-bs-target="#navLinks">
        <span class="navbar-toggler-icon"></span>
    </button>
<div class="collapse navbar-collapse" id="navLinks">
<ul class="navbar-nav ms-auto">
<li class="nav-item">
<a class="nav-link" href="index.html">Home</a>
</li>
<li class="nav-item">
<a class="nav-link" href="about.html">About</a>
</li>
<li class="nav-item">
<a class="nav-link" href="biography.html">Biography</a>
</li>
<li class="nav-item">
<a class="nav-link" href="research.html">Books & Research</a>
</li>
<li class="nav-item">
<a class="nav-link" href="gallery.html">Gallery</a>
</li>
<li class="nav-item">
<a class="nav-link" href="Explore.html">Site Map</a>
</li>
<li class="nav-item">
<a class="nav-link" href="contact.html">Contact us</a>
</li>
</ul>
<span class="visitor-count">
Visitors: <span id="visitorCount">0</span>
</span>
</div>
`;

document.getElementById("footer").innerHTML = `
    <ul class="footer-items">
<li><h3>Important Links</h3></li>
<li><a href="index.html">Home</a></li>
<li><a href="about.html">About</a></li>
<li><a href="Explore.html">Explore</a></li>
<li><a href="gallery.html">Gallery</a></li>
</ul>
<ul class="footer-items">
<li><h3>Categories</h3></li>
<li><a href="laureates.html?laureate=physics">Physics</a></li>
<li><a href="laureates.html?laureate=chemistry">Chemistry</a></li>
<li><a href="laureates.html?laureate=medicine">Medicine</a></li>
<li><a href="laureates.html?laureate=peace">Peace</a></li>
<li><a href="laureates.html?laureate=literatur">Literature</a></li>
<li><a href="laureates.html?laureate=economics">Economics</a></li>
</ul>
<ul class="footer-items">  
<li><h3>Contact us</h3></li>
<li><h6>📍Stockholm, Sweden</h6></li>
<li><h6>✉️+46 8 123 456</h6></li>
<li><h6>📞 info@nobelprize.org</h6></li>
<br>
<li> <a class="social-icon" href="https://www.facebook.com/"><i class="fa-brands fa-facebook"></i></a>
<a class="social-icon" href="https://www.instagram.com/?hl=en"><i class="fa-brands fa-instagram"></i></a>
<a class="social-icon" href="https://www.youtube.com/"><i class="fa-brands fa-youtube"></i></a>
<a class="social-icon" href="https://www.linkedin.com/company/twitter"><i class="fa-brands fa-twitter"></i></a></li>
</ul>
`;

// VISITOR COUNTER
let visitorCount = localStorage.getItem("visitorCount") || 0;

if (!sessionStorage.getItem("visited")) {
    visitorCount++;
    localStorage.setItem("visitorCount", visitorCount);
    sessionStorage.setItem("visited", "true");
}

document.getElementById("visitorCount").textContent = visitorCount;


// TICKER
document.body.insertAdjacentHTML("beforeend", `
    <div class="ticker">
        <div class="ticker-content" id="tickerContent">
            Loading date, time and location...
        </div>
    </div>

    <span id="visitorLocation" style="display:none;">
        Location: Getting location...
    </span>
`);

function updateTicker() {
    let now = new Date();

    let date = now.toLocaleDateString();
    let time = now.toLocaleTimeString();

    let location = document.getElementById("visitorLocation").textContent;

    let info = `📅 Date: ${date}  |  🕒 Time: ${time}  |  📍 ${location}`;

    document.getElementById("tickerContent").textContent =
         info ;
}

function getVisitorLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            async function(position) {
                let lat = position.coords.latitude;
                let lon = position.coords.longitude;

                try {
                    let response = await fetch(
                        `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lon}`
                    );

                    let data = await response.json();
                    let address = data.address;

                    let city = address.city ||
                               address.town ||
                               address.village ||
                               address.suburb ||
                               "Unknown City";

                    let country = address.country || "";

                    document.getElementById("visitorLocation").textContent =
                        `Location: ${city}, ${country}`;

                } catch (error) {
                    document.getElementById("visitorLocation").textContent =
                        "Location: Unavailable";
                }

                updateTicker();
            },
            function() {
                document.getElementById("visitorLocation").textContent =
                    "Location: Permission Denied";

                updateTicker();
            }
        );
    } else {
        document.getElementById("visitorLocation").textContent =
            "Location: Not Supported";

        updateTicker();
    }
}

getVisitorLocation();
updateTicker();
setInterval(updateTicker, 1000);
