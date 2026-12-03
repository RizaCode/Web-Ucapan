
// ===================================
// PERSONAL INFORMATION
// ===================================

const recipientName = "Bungsu";
const senderName = "Sulung";


// ===================================
// GREETING DATABASE
// ===================================

const greetings = {

    morning: {
        title: "Good Morning!",
        label: "A beautiful day begins",
        icon: "🌅",

        message: `Selamat pagi, orang tersayang! ☀️

Semoga hari ini membawa banyak kebahagiaan untukmu. Jangan lupa sarapan, jaga kesehatan, dan tetap semangat menjalani aktivitasmu.

Remember, someone is always wishing the best for you. ♡`
    },

    afternoon: {
        title: "Good Afternoon!",
        label: "Take a little break",
        icon: "🌤️",

        message: `Selamat siang, kesayanganku! 🌻

Bagaimana harimu sejauh ini? Jangan terlalu memaksakan diri, ya. Istirahat sebentar dan jangan lupa makan siang.

I hope your day is going wonderfully! ♡`
    },

    evening: {
        title: "Good Evening!",
        label: "A lovely evening for you",
        icon: "🌇",

        message: `Selamat sore, orang favoritku! 🌷

Hari yang panjang akhirnya hampir selesai. Semoga semua urusanmu hari ini berjalan lancar.

Terima kasih sudah berusaha sejauh ini. You did great today! ♡`
    },

    night: {
        title: "Good Night!",
        label: "Time to rest your mind",
        icon: "🌙",

        message: `Selamat malam, kesayanganku! 🌙

Sekarang waktunya beristirahat. Tinggalkan dulu semua lelahmu hari ini dan nikmati waktu istirahatmu.

Semoga tidurmu nyenyak dan besok kita bertemu dengan hari yang lebih indah.

Sweet dreams! ♡`
    }

};


// ===================================
// DETECT CURRENT TIME
// ===================================

function getCurrentGreeting() {

    const hour = new Date().getHours();

    if (hour >= 4 && hour < 11) {
        return "morning";
    }

    if (hour >= 11 && hour < 15) {
        return "afternoon";
    }

    if (hour >= 15 && hour < 18) {
        return "evening";
    }

    return "night";
}


// ===================================
// CHANGE GREETING
// ===================================

function changeGreeting(type) {

    const data = greetings[type];

    document.getElementById("greeting-title").textContent =
        data.title;

    document.getElementById("greeting-label").textContent =
        data.label;

    document.getElementById("illustration").textContent =
        data.icon;

    document.getElementById("message").textContent =
        data.message;

}


// ===================================
// DIGITAL CLOCK
// ===================================

function updateClock() {

    const now = new Date();

    const time = now.toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
    });

    const date = now.toLocaleDateString("id-ID", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    document.getElementById("clock").textContent = time;

    document.getElementById("date").textContent = date;

}


// ===================================
// MESSAGE TOGGLE BUTTON
// ===================================

function toggleMessage() {

    const button = document.getElementById("messageButton");

    const panel = document.getElementById("messagePanel");

    const isOpen =
        button.getAttribute("aria-expanded") === "true";

    button.setAttribute("aria-expanded", String(!isOpen));

    panel.classList.toggle("open", !isOpen);

    panel.setAttribute("aria-hidden", String(isOpen));

    button.innerHTML = !isOpen
        ? "<span>💌</span><span>Close Your Message</span>"
        : "<span>💌</span><span>Open Your Message</span>";

}


// ===================================
// INITIALIZE APPLICATION
// ===================================

function initApp() {

    // Set names
    document.getElementById("recipient").textContent =
        recipientName;

    document.getElementById("sender").textContent =
        senderName;


    // Message button
    document.getElementById("messageButton")
        .addEventListener("click", toggleMessage);

        
    // Initial greeting
    changeGreeting(getCurrentGreeting());

    updateClock();


    // Update clock every second
    setInterval(updateClock, 1000);


    // Check greeting every minute
    setInterval(function() {

        changeGreeting(getCurrentGreeting());

    }, 60000);

}


// Run application
initApp();
