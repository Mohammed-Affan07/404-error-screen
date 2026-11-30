
/* ==========================================
   LOSTFLIGHT - HOMEPAGE
   COMPLETE FINAL JAVASCRIPT
   ========================================== */

console.log("LostFlight homepage loaded! ✨");

// ==========================================
// 1. GENERATE BACKGROUND STARS
// ==========================================

const starsContainer = document.querySelector("#stars");

if (starsContainer) {

    for (let i = 0; i < 100; i++) {

        const star = document.createElement("span");

        star.classList.add("star");

        star.textContent =
            Math.random() > 0.5 ? "✦" : "·";

        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";

        star.style.fontSize =
            (Math.random() * 12 + 5) + "px";

        star.style.animationDelay =
            Math.random() * 3 + "s";

        star.style.animationDuration =
            (Math.random() * 3 + 2) + "s";

        starsContainer.appendChild(star);

    }

}


// ==========================================
// 2. SHOOTING STAR EFFECT
// ==========================================

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

function createShootingStar() {

    if (!starsContainer || reducedMotion) {
        return;
    }

    const shootingStar = document.createElement("span");

    shootingStar.classList.add("shooting-star");

    shootingStar.style.left =
        (Math.random() * 80 + 20) + "%";

    shootingStar.style.top =
        (Math.random() * 45) + "%";

    starsContainer.appendChild(shootingStar);

    setTimeout(() => {
        shootingStar.remove();
    }, 1300);

}

// Create shooting stars occasionally.

if (!reducedMotion) {

    createShootingStar();

    setInterval(() => {

        createShootingStar();

    }, 5000);

}


// ==========================================
// 3. DAY / NIGHT THEME TOGGLE
// ==========================================

const themeToggle = document.querySelector("#themeToggle");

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
// 4. GHOST INTERACTION
// ==========================================

const ghost = document.querySelector("#ghost");

const ghostMessage =
    document.querySelector("#ghostMessage");

const ghostMessages = [

    "Hi there, little wanderer! ♡",

    "You look like someone who loves adventures! ✨",

    "Psst... I know a secret place! 🤫",

    "Don't worry, I'll guide you! 💗",

    "You're my new favourite human! 🥰",

    "Let's collect some stars together! ⭐",

    "The moon says hello! 🌙",

    "Sending you a magical ghost hug! 🤗",

    "You're doing amazing, little explorer! 💖",

    "I wish I could fly as high as the moon! 🌙"

];

function talkToGhost() {

    if (!ghost || !ghostMessage) {
        return;
    }

    const randomIndex =
        Math.floor(Math.random() * ghostMessages.length);

    ghostMessage.textContent =
        ghostMessages[randomIndex];

    // Restart ghost animation.

    ghost.animate(
        [
            {
                transform: "translateY(0) scale(1)"
            },
            {
                transform: "translateY(-25px) scale(1.08)"
            },
            {
                transform: "translateY(0) scale(1)"
            }
        ],
        {
            duration: 550,
            easing: "ease-in-out"
        }
    );

}

if (ghost) {

    ghost.addEventListener("click", talkToGhost);

    // Keyboard accessibility.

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
// 5. SCROLL REVEAL ANIMATIONS
// ==========================================

const revealElements = document.querySelectorAll(
    ".about, .feature-card, .adventure-link"
);

if (reducedMotion) {

    revealElements.forEach((element) => {
        element.classList.add("visible");
    });

} else if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.15
        }
    );

    revealElements.forEach((element) => {

        element.classList.add("reveal");

        revealObserver.observe(element);

    });

} else {

    revealElements.forEach((element) => {
        element.classList.add("visible");
    });

}


// ==========================================
// 6. CONSOLE MESSAGE
// ==========================================

console.log(
    "100 magical stars are shining in the LostFlight sky! ⭐"
);

console.log(
    "Your little ghost is waiting to meet you! 👻"
);
