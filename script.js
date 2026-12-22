function showMessage(type) {

    if (type === "Lost") {
        alert("You selected: Report a Lost Item");
    }

    else if (type === "Found") {
        alert("You selected: Report a Found Item");
    }

    else {
        alert("Welcome to Campus Connect!");
    }

}

function scrollToReport() {

    document.getElementById("report").scrollIntoView({
        behavior: "smooth"
    });

}

/* RANDOM THEME FOR ALL PAGES */

const themes = [
    {
        accent: "#a78bfa",
        light: "#e0aaff",
        glow: "rgba(167,139,250,0.4)"
    },
    {
        accent: "#00bcd4",
        light: "#80deea",
        glow: "rgba(0,188,212,0.4)"
    },
    {
        accent: "#ff6584",
        light: "#ffb3c1",
        glow: "rgba(255,101,132,0.4)"
    },
    {
        accent: "#38d996",
        light: "#a5f3ce",
        glow: "rgba(56,217,150,0.4)"
    },
    {
        accent: "#ff9f43",
        light: "#ffd08a",
        glow: "rgba(255,159,67,0.4)"
    },
    {
        accent: "#4f8cff",
        light: "#a5c5ff",
        glow: "rgba(79,140,255,0.4)"
    }
];

let themeIndex = sessionStorage.getItem("portfolioTheme");

if (themeIndex === null) {
    themeIndex = Math.floor(Math.random() * themes.length);
    sessionStorage.setItem("portfolioTheme", themeIndex);
}

const theme = themes[Number(themeIndex)];

document.documentElement.style.setProperty(
    "--accent", theme.accent
);

document.documentElement.style.setProperty(
    "--accent-light", theme.light
);

document.documentElement.style.setProperty(
    "--accent-glow", theme.glow
);

/* PHOTO SWITCHING */

document.querySelectorAll(".photo-slider").forEach(slider => {

    const image = slider.querySelector("img");

    const images = slider.dataset.images.split(",");

    let currentIndex = 0;

    function changePhoto(direction) {

        currentIndex =
            (currentIndex + direction + images.length)
            % images.length;

        image.style.opacity = "0";

        setTimeout(() => {
            image.src = images[currentIndex];
            image.style.opacity = "1";
        }, 200);
    }

    slider.querySelector(".prev").addEventListener(
        "click", () => changePhoto(-1)
    );

    slider.querySelector(".next").addEventListener(
        "click", () => changePhoto(1)
    );

});
