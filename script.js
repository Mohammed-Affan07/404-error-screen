
/* ==========================================
   LOSTFLIGHT - 404 ADVENTURE
   COMPLETE FINAL JAVASCRIPT
   ========================================== */

console.log("LostFlight adventure started! 💗");


// ==========================================
// 1. BACKGROUND STARS
// ==========================================

const starsBackground =
    document.getElementById("stars");

if (starsBackground) {

    for (let i = 0; i < 90; i++) {

        const star = document.createElement("span");

        star.classList.add("background-star");

        star.textContent =
            Math.random() > 0.5 ? "✦" : "·";

        star.style.left =
            Math.random() * 100 + "%";

        star.style.top =
            Math.random() * 100 + "%";

        star.style.fontSize =
            (Math.random() * 12 + 5) + "px";

        star.style.animationDelay =
            Math.random() * 3 + "s";

        star.style.animationDuration =
            (Math.random() * 3 + 2) + "s";

        starsBackground.appendChild(star);

    }

}


// ==========================================
// 2. THEME TOGGLE
// ==========================================

const themeToggle =
    document.getElementById("themeToggle");

if (themeToggle) {

    themeToggle.addEventListener("click", () => {

        document.body.classList.toggle("day-mode");

        const isDay =
            document.body.classList.contains("day-mode");

        themeToggle.textContent =
            isDay ? "🌙" : "☀️";

        themeToggle.setAttribute(
            "aria-label",
            isDay ? "Switch to night theme" : "Switch to day theme"
        );

    });

}


// ==========================================
// 3. GHOST INTERACTION
// ==========================================

const ghost = document.getElementById("ghost");

const ghostMessage =
    document.getElementById("ghostMessage");

const ghostMessages = [

    "Boo! Did I surprise you? 👻",

    "I'm lost too! 🥺",

    "Follow the stars! ✨",

    "Let's find our way home! 💗",

    "You found my secret hideout! 🌸",

    "Sending you a ghost hug! 🤗",

    "Can you help me find my home? 🏡",

    "You're doing amazing, explorer! ⭐",

    "The moon says hello! 🌙",

    "I think we're going on an adventure! 💫"

];

function makeGhostBounce() {

    if (!ghost) {
        return;
    }

    ghost.classList.remove("bounce");

    void ghost.offsetWidth;

    ghost.classList.add("bounce");

}

function talkToGhost() {

    if (!ghost || !ghostMessage) {
        return;
    }

    const randomIndex =
        Math.floor(Math.random() * ghostMessages.length);

    ghostMessage.textContent =
        ghostMessages[randomIndex];

    makeGhostBounce();

}

if (ghost) {

    ghost.addEventListener("click", talkToGhost);

    ghost.addEventListener("keydown", (event) => {

        if (
            event.key === "Enter" ||
            event.key === " "
        ) {

            event.preventDefault();

            talkToGhost();

        }

    });

}


// ==========================================
// 4. HOME BUTTON
// ==========================================

// IMPORTANT:
// Do not prevent the default link navigation.
// The browser must be allowed to open index.html.

const homeButton =
    document.getElementById("homeButton");

if (homeButton) {

    homeButton.addEventListener("click", () => {

        if (ghostMessage) {

            ghostMessage.textContent =
                "Yay! Let's fly back home! 🏡💗";

        }

        makeGhostBounce();

    });

}


// ==========================================
// 5. EASTER EGG
// ==========================================

const secret404 =
    document.getElementById("secret404");

const secretSurprise =
    document.getElementById("secretSurprise");

let clickCount = 0;

if (secret404 && secretSurprise) {

    secret404.addEventListener("click", () => {

        clickCount++;

        if (clickCount === 5) {

            secretSurprise.classList.add("show");

            secretSurprise.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

            if (ghostMessage) {

                ghostMessage.textContent =
                    "Wow! You discovered a secret! 🎉💗";

            }

        }

    });

}


// ==========================================
// 6. STAR COLLECTION GAME
// ==========================================

const starButtons =
    document.querySelectorAll(".collect-star");

const starCount =
    document.getElementById("starCount");

const treasure =
    document.getElementById("treasure");

const restartButton =
    document.getElementById("restartButton");

let collectedStars = 0;

function updateStarCounter() {

    if (starCount) {

        starCount.textContent = collectedStars;

    }

}

function collectStar(star) {

    // Stop duplicate collection.

    if (star.classList.contains("collected")) {
        return;
    }

    // Mark the star as collected.

    star.classList.add("collected");

    star.setAttribute("aria-label", "Star collected");

    collectedStars++;

    updateStarCounter();

    // Ghost reaction.

    if (ghostMessage) {

        ghostMessage.textContent =
            "Yay! You found a star! ⭐💗";

    }

    makeGhostBounce();

    // Check whether all stars are collected.

    if (collectedStars === starButtons.length) {

        setTimeout(() => {

            if (treasure) {

                treasure.classList.add("show");

                treasure.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });

            }

            if (ghostMessage) {

                ghostMessage.textContent =
                    "YOU DID IT! You're a star explorer! 🎉";

            }

        }, 500);

    }

}

starButtons.forEach((star) => {

    star.addEventListener("click", () => {

        collectStar(star);

    });

});


// ==========================================
// 7. RESTART ADVENTURE
// ==========================================

if (restartButton) {

    restartButton.addEventListener("click", () => {

        // Reset the score.

        collectedStars = 0;

        updateStarCounter();

        // Make all stars collectible again.

        starButtons.forEach((star) => {

            star.classList.remove("collected");

            star.setAttribute(
                "aria-label",
                "Collect a star"
            );

        });

        // Hide the treasure.

        if (treasure) {

            treasure.classList.remove("show");

        }

        // Reset the ghost message.

        if (ghostMessage) {

            ghostMessage.textContent =
                "Ready for another adventure? 💗";

        }

        makeGhostBounce();

        // Return to the adventure section.

        const adventure =
            document.getElementById("adventure");

        if (adventure) {

            adventure.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

}


// ==========================================
// 8. INITIAL STATE
// ==========================================

updateStarCounter();

console.log("Three magical stars are waiting to be found! ⭐");
console.log("Happy exploring! 👻");
