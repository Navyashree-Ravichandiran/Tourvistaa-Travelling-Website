// ================= MOBILE MENU =================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {

        navLinks.classList.toggle("active");

        const icon = menuBtn.querySelector("i");

        if (icon) {
            icon.classList.toggle("fa-bars");
            icon.classList.toggle("fa-xmark");
        }
    });
}


// ================= CLOSE MOBILE MENU =================

document.querySelectorAll(".nav-links a").forEach(function (link) {

    link.addEventListener("click", function () {

        if (navLinks) {
            navLinks.classList.remove("active");
        }

        if (menuBtn) {
            const icon = menuBtn.querySelector("i");

            if (icon) {
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            }
        }
    });
});


// ================= SEARCH DESTINATION =================

// ================= DESTINATION SEARCH =================

const destinationData = {

    "ooty": {
        name: "Ooty",
        country: "Tamil Nadu, India",
        image: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1200&q=90",
        description: "Ooty is a beautiful hill station surrounded by green mountains, tea gardens and peaceful valleys. It is perfect for nature lovers and relaxing getaways.",
        bestTime: "October - June",
        rating: "4.8 / 5",
        famous: "Hills & Tea Gardens"
    },

    "kodaikanal": {
        name: "Kodaikanal",
        country: "Tamil Nadu, India",
        image: "https://images.unsplash.com/photo-1605640840605-14ac1855827b?auto=format&fit=crop&w=1200&q=90",
        description: "Kodaikanal is a peaceful hill station famous for its misty mountains, beautiful lake, waterfalls and cool climate.",
        bestTime: "April - June",
        rating: "4.7 / 5",
        famous: "Lake & Waterfalls"
    },

    "munnar": {
        name: "Munnar",
        country: "Kerala, India",
        image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=90",
        description: "Munnar is known for its endless tea plantations, mist-covered mountains and peaceful natural beauty.",
        bestTime: "September - May",
        rating: "4.8 / 5",
        famous: "Tea Plantations"
    },

    "goa": {
        name: "Goa",
        country: "India",
        image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=90",
        description: "Goa is a colourful coastal destination famous for beautiful beaches, sunsets, nightlife and relaxing holidays.",
        bestTime: "November - February",
        rating: "4.7 / 5",
        famous: "Beaches & Nightlife"
    },

    "manali": {
        name: "Manali",
        country: "Himachal Pradesh, India",
        image: "https://images.unsplash.com/photo-1504598318550-17eba1008a68?auto=format&fit=crop&w=1200&q=90",
        description: "Manali is a stunning Himalayan destination offering snow-covered mountains, valleys, adventure activities and peaceful nature.",
        bestTime: "October - June",
        rating: "4.9 / 5",
        famous: "Mountains & Adventure"
    },

    "jaipur": {
        name: "Jaipur",
        country: "Rajasthan, India",
        image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=90",
        description: "Jaipur, the Pink City, is famous for magnificent forts, royal palaces, colourful markets and rich Rajasthani culture.",
        bestTime: "October - March",
        rating: "4.7 / 5",
        famous: "Forts & Royal Heritage"
    },

    "agra": {
        name: "Agra",
        country: "Uttar Pradesh, India",
        image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=90",
        description: "Agra is home to the magnificent Taj Mahal and offers a beautiful journey through India's rich history and Mughal architecture.",
        bestTime: "October - March",
        rating: "4.8 / 5",
        famous: "Taj Mahal & Heritage"
    },

    "kashmir": {
        name: "Kashmir",
        country: "India",
        image: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1200&q=90",
        description: "Kashmir is known for its breathtaking valleys, snow-covered mountains, peaceful lakes and beautiful landscapes.",
        bestTime: "March - October",
        rating: "4.9 / 5",
        famous: "Valleys & Snow"
    },

    "dubai": {
        name: "Dubai",
        country: "United Arab Emirates",
        image: "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1200&q=90",
        description: "Dubai combines modern architecture, luxury shopping, desert adventures and unforgettable city experiences.",
        bestTime: "November - March",
        rating: "4.8 / 5",
        famous: "Luxury & Adventure"
    },

    "paris": {
        name: "Paris",
        country: "France",
        image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=90",
        description: "Paris is the City of Love, famous for the Eiffel Tower, beautiful streets, museums, art, fashion and romantic experiences.",
        bestTime: "April - October",
        rating: "4.9 / 5",
        famous: "Eiffel Tower & Culture"
    },

    "maldives": {
        name: "Maldives",
        country: "Maldives",
        image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=90",
        description: "The Maldives is a tropical paradise with crystal-clear water, white sandy beaches, beautiful resorts and unforgettable sunsets.",
        bestTime: "November - April",
        rating: "4.9 / 5",
        famous: "Beaches & Islands"
    },

    "bali": {
        name: "Bali",
        country: "Indonesia",
        image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=90",
        description: "Bali offers beautiful beaches, green rice terraces, temples, waterfalls and a peaceful island atmosphere.",
        bestTime: "April - October",
        rating: "4.8 / 5",
        famous: "Beaches & Temples"
    },

    "singapore": {
        name: "Singapore",
        country: "Singapore",
        image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1200&q=90",
        description: "Singapore is a modern city destination famous for futuristic architecture, gardens, shopping and delicious food.",
        bestTime: "February - April",
        rating: "4.8 / 5",
        famous: "City & Modern Attractions"
    },

    "london": {
        name: "London",
        country: "United Kingdom",
        image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=90",
        description: "London is a vibrant city filled with historic landmarks, royal heritage, museums, shopping streets and beautiful parks.",
        bestTime: "March - August",
        rating: "4.7 / 5",
        famous: "History & Landmarks"
    },

    "switzerland": {
        name: "Switzerland",
        country: "Europe",
        image: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1200&q=90",
        description: "Switzerland is famous for majestic Alps, peaceful lakes, scenic train journeys and charming mountain villages.",
        bestTime: "June - September",
        rating: "4.9 / 5",
        famous: "Alps & Scenic Views"
    },

    "japan": {
        name: "Japan",
        country: "Japan",
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=90",
        description: "Japan beautifully combines ancient traditions, modern cities, cherry blossoms, temples and unique cultural experiences.",
        bestTime: "March - May",
        rating: "4.9 / 5",
        famous: "Culture & Cherry Blossoms"
    }

}


// ================= SEARCH FUNCTION =================

function searchTrip() {

    const input =
        document.getElementById("destinationSearch");

    const searchResults =
        document.getElementById("searchResults");

    const searchValue =
        input.value.trim().toLowerCase();


    if (searchValue === "") {

        searchResults.style.display = "none";

        return;
    }


    // Exact / partial search

    let destination = null;

    for (const key in destinationData) {

        if (
            key === searchValue ||
            destinationData[key].name.toLowerCase().includes(searchValue)
        ) {

            destination = destinationData[key];

            break;
        }
    }


    // If destination found

    if (destination) {

        document.getElementById("resultTitle").textContent =
            "Explore " + destination.name;

        document.getElementById("resultSubtitle").textContent =
            "Discover everything you need to know about this beautiful destination.";

        document.getElementById("resultLocation").innerHTML =
            '<i class="fa-solid fa-location-dot"></i> ' +
            destination.country;

        document.getElementById("resultPlace").textContent =
            destination.name;

        document.getElementById("resultDescription").textContent =
            destination.description;

        document.getElementById("resultBestTime").textContent =
            destination.bestTime;

        document.getElementById("resultRating").textContent =
            destination.rating;

        document.getElementById("resultFamous").textContent =
            destination.famous;

        document.getElementById("resultImage").src =
            destination.image;

        document.getElementById("resultImage").alt =
            destination.name;


        // Book button

        document.getElementById("resultBookButton").onclick =
            function () {

                bookPackage(destination.name);

            };


        // Show result

        searchResults.style.display = "block";


        // Scroll to result

        setTimeout(function () {

            searchResults.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }, 100);

    }

    else {

        // No destination found

        searchResults.style.display = "block";

        document.getElementById("resultTitle").textContent =
            "Destination Not Found";

        document.getElementById("resultSubtitle").textContent =
            "We couldn't find \"" + input.value + "\" in our destination list.";

        document.getElementById("resultLocation").innerHTML =
            '<i class="fa-solid fa-location-dot"></i> TOURVISTAA';

        document.getElementById("resultPlace").textContent =
            input.value;

        document.getElementById("resultDescription").textContent =
            "We are currently preparing travel information for this destination. Please try another popular destination from our list.";

        document.getElementById("resultBestTime").textContent =
            "Coming Soon";

        document.getElementById("resultRating").textContent =
            "—";

        document.getElementById("resultFamous").textContent =
            "Coming Soon";

        document.getElementById("resultImage").src =
            "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=90";

        document.getElementById("resultImage").alt =
            "Travel destination";


        document.getElementById("resultBookButton").onclick =
            function () {

                alert(
                    "Travel details for " +
                    input.value +
                    " are coming soon! 🌍"
                );

            };


        searchResults.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }

}

// ================= BOOK PACKAGE =================

function bookPackage(place) {

    const bookingSection =
        document.getElementById("booking");

    const destination =
        document.getElementById("bookingDestination");

    if (destination) {
        destination.value = place;
    }

    if (bookingSection) {
        bookingSection.scrollIntoView({
            behavior: "smooth"
        });
    }
}


// ================= CONFIRM BOOKING =================

function confirmBooking(event) {

    event.preventDefault();

    const name =
        document.getElementById("bookingName").value.trim();

    const email =
        document.getElementById("bookingEmail").value.trim();

    const destination =
        document.getElementById("bookingDestination").value;

    const travelers =
        document.getElementById("bookingTravelers").value;

    const checkIn =
        document.getElementById("bookingCheckIn").value;

    const checkOut =
        document.getElementById("bookingCheckOut").value;


    // NAME

    if (name === "") {
        alert("Please enter your name 👤");
        return;
    }


    // EMAIL

    if (email === "") {
        alert("Please enter your email 📧");
        return;
    }


    // DESTINATION

    if (destination === "") {
        alert("Please select your destination 🌍");
        return;
    }


    // TRAVELERS

    if (travelers === "") {
        alert("Please select travelers 👥");
        return;
    }


    // CHECK IN

    if (checkIn === "") {
        alert("Please select check-in date 📅");
        return;
    }


    // CHECK OUT

    if (checkOut === "") {
        alert("Please select check-out date 📅");
        return;
    }


    // DATE CHECK

    if (new Date(checkOut) < new Date(checkIn)) {

        alert(
            "Check-out date must be after check-in date ❌"
        );

        return;
    }


    // ================= POPUP DETAILS =================

    const popupDestination =
        document.getElementById("popupDestination");

    const popupTravelers =
        document.getElementById("popupTravelers");

    const popupCheckIn =
        document.getElementById("popupCheckIn");

    const popupCheckOut =
        document.getElementById("popupCheckOut");


    if (popupDestination) {
        popupDestination.textContent = destination;
    }

    if (popupTravelers) {
        popupTravelers.textContent = travelers;
    }

    if (popupCheckIn) {
        popupCheckIn.textContent = checkIn;
    }

    if (popupCheckOut) {
        popupCheckOut.textContent = checkOut;
    }


    // ================= OPEN POPUP =================

    const popup =
        document.getElementById("bookingPopup");

    if (popup) {

        popup.classList.add("active");

    } else {

        // If popup HTML is missing
        alert(
            "Booking confirmed successfully! 🎉"
        );
    }


    // RESET FORM

    event.target.reset();
}


// ================= CLOSE BOOKING POPUP =================

function closeBookingPopup() {

    const popup =
        document.getElementById("bookingPopup");

    if (popup) {
        popup.classList.remove("active");
    }

    // Go to Home

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// ================= CONTACT FORM =================

function sendMessage(event) {

    event.preventDefault();

    alert(
        "Thank you for contacting TOURVISTAA! 💚\n\n" +
        "Your message has been received.\n" +
        "Our team will contact you soon."
    );

    event.target.reset();
}


// ================= NEWSLETTER =================

function subscribeNewsletter(event) {

    event.preventDefault();

    const email =
        event.target.querySelector("input").value.trim();

    if (email === "") {

        alert("Please enter your email 📧");

        return;
    }

    alert(
        "Welcome to TOURVISTAA! 🌿✈️\n\n" +
        email +
        " subscribed successfully."
    );

    event.target.reset();
}


// ================= DATE SETTINGS =================

const today =
    new Date().toISOString().split("T")[0];

const checkIn =
    document.getElementById("bookingCheckIn");

const checkOut =
    document.getElementById("bookingCheckOut");


if (checkIn) {
    checkIn.min = today;
}


if (checkOut) {
    checkOut.min = today;
}


if (checkIn && checkOut) {

    checkIn.addEventListener("change", function () {

        checkOut.min = checkIn.value;

    });
}


// ================= NAVBAR SCROLL =================

window.addEventListener("scroll", function () {

    const header =
        document.querySelector(".header");

    if (!header) return;

    if (window.scrollY > 50) {

        header.style.background =
            "rgba(6, 35, 29, 0.97)";

    } else {

        header.style.background =
            "rgba(8, 38, 32, 0.88)";
    }
})
// ================= LOGIN USER DISPLAY =================

const loggedIn =
    localStorage.getItem("tourvistaaLoggedIn");

const userName =
    localStorage.getItem("tourvistaaUserName");

const userArea =
    document.getElementById("userArea");

const welcomeUser =
    document.getElementById("welcomeUser");

const loginButton =
    document.getElementById("loginButton");

if (loggedIn === "true" && userName) {
    if (userArea) {
        userArea.style.display = "flex";
    }

    if (welcomeUser) {
        welcomeUser.textContent =
            "Welcome, " + userName;
    }

    if (loginButton) {
        loginButton.style.display = "none";
    }

} else {
    if (userArea) {
        userArea.style.display = "none";
    }

    if (loginButton) {
        loginButton.style.display = "inline-flex";
    }
}


// ================= LOGOUT =================

function logoutUser() {

    localStorage.removeItem("tourvistaaLoggedIn");
    localStorage.removeItem("tourvistaaUserName");

    alert("You have been logged out successfully! 👋");

    window.location.href = "index.html";
}