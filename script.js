const slider = document.getElementById("moodSlider");
const moodValue = document.getElementById("moodValue");
const vibeButton = document.getElementById("vibeButton");
const songList = document.getElementById("songList");
const actionList = document.getElementById("actionList");
const moodTitle = document.getElementById("moodTitle");
const moodQuote = document.getElementById("moodQuote");
const moodBadge = document.getElementById("moodBadge");
const quickPicks = document.querySelectorAll(".pill");

const moodProfiles = [
    {
        min: 8,
        max: 10,
        badge: "Radiant",
        emoji: "🌞",
        color: "#ffd166",
        accent: "#ff8c42",
        title: "Radiant and unstoppable",
        quote: "Ride this wave—share it, move, make something bold.",
        songs: [
            { title: "Free — Florence + The Machine", url: "https://www.youtube.com/results?search_query=Free+Florence+The+Machine" },
            { title: "Higher Power — Coldplay", url: "https://www.youtube.com/results?search_query=Higher+Power+Coldplay" },
            { title: "Golden Hour — JVKE", url: "https://www.youtube.com/results?search_query=Golden+Hour+JVKE" },
            { title: "Light It Up — Major Lazer", url: "https://www.youtube.com/results?search_query=Light+It+Up+Major+Lazer" },
            { title: "Fire — Sara Bareilles", url: "https://www.youtube.com/results?search_query=Fire+Sara+Bareilles" }
        ],
        actions: [
            "Text a win to someone you trust.",
            "Take a 5-minute stretch and dance break.",
            "Queue up a focus playlist and tackle a small goal.",
            "Offer help to a friend—spread the energy."
        ]
    },
    {
        min: 5,
        max: 7,
        badge: "Steady",
        emoji: "🌤️",
        color: "#7ce7ff",
        accent: "#70f3ff",
        title: "Steady and open",
        quote: "You have room for curiosity and small adventures.",
        songs: [
            { title: "Sunset Lover — Petit Biscuit", url: "https://www.youtube.com/results?search_query=Sunset+Lover+Petit+Biscuit" },
            { title: "Good Life — OneRepublic", url: "https://www.youtube.com/results?search_query=Good+Life+OneRepublic" },
            { title: "Talk — Khalid", url: "https://www.youtube.com/results?search_query=Talk+Khalid" },
            { title: "Electric — Alina Baraz", url: "https://www.youtube.com/results?search_query=Electric+Alina+Baraz" },
            { title: "Sunday Best — Surfaces", url: "https://www.youtube.com/results?search_query=Sunday+Best+Surfaces" }
        ],
        actions: [
            "Step outside for three deep breaths.",
            "Jot down two things you’re grateful for.",
            "Make a short list: one task to start, one to finish.",
            "Sip water slowly; pause before the next thing."
        ]
    },
    {
        min: 1,
        max: 4,
        badge: "Gentle",
        emoji: "🌙",
        color: "#ff8fab",
        accent: "#f72585",
        title: "Tender and recharging",
        quote: "It’s okay to move softly. Small steps count.",
        songs: [
            { title: "Sea of Love — Cat Power", url: "https://www.youtube.com/results?search_query=Sea+of+Love+Cat+Power" },
            { title: "Holocene — Bon Iver", url: "https://www.youtube.com/results?search_query=Holocene+Bon+Iver" },
            { title: "Ivy — Taylor Swift", url: "https://www.youtube.com/results?search_query=Ivy+Taylor+Swift" },
            { title: "Everything — Keaton Henson", url: "https://www.youtube.com/results?search_query=Everything+Keaton+Henson" },
            { title: "Better Days — Dermot Kennedy", url: "https://www.youtube.com/results?search_query=Better+Days+Dermot+Kennedy" }
        ],
        actions: [
            "Find a quiet spot and breathe for 60 seconds.",
            "Send yourself kindness: write one gentle sentence.",
            "Drink water or make a warm tea.",
            "Lower the lights and let a calm track play through."
        ]
    }
];

function clampMood(value) {
    const safeNumber = Number(value);
    if (Number.isNaN(safeNumber)) return 5;
    return Math.min(10, Math.max(1, Math.round(safeNumber)));
}

function findProfile(value) {
    return moodProfiles.find(profile => value >= profile.min && value <= profile.max) || moodProfiles[1];
}

function renderList(element, items) {
    element.innerHTML = "";
    items.forEach(item => {
        const li = document.createElement("li");
        if (typeof item === "string") {
            li.textContent = item;
        } else {
            const link = document.createElement("a");
            link.href = item.url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.textContent = item.title;
            li.appendChild(link);
        }
        element.appendChild(li);
    });
}

function renderMood(profile) {
    moodBadge.textContent = `${profile.badge} ${profile.emoji}`;
    moodBadge.style.background = `linear-gradient(120deg, ${profile.color}, ${profile.accent})`;
    moodTitle.textContent = profile.title;
    moodQuote.textContent = profile.quote;
    renderList(songList, profile.songs);
    renderList(actionList, profile.actions);
}

function updateMood(value) {
    const moodNumber = clampMood(value);
    slider.value = moodNumber;
    moodValue.textContent = moodNumber;
    renderMood(findProfile(moodNumber));
}

slider.addEventListener("input", () => updateMood(slider.value));
vibeButton.addEventListener("click", () => updateMood(slider.value));

quickPicks.forEach(button => {
    button.addEventListener("click", () => updateMood(button.dataset.value));
});

updateMood(slider.value);
