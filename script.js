/* =========================================
   PAGE NAVIGATION
========================================= */

let currentPage = 1;

const totalPages = 7;


/**
 * 
 Song
 */
function startSurprise() {

    const music = document.getElementById("birthdayMusic");

    if (music) {
        music.volume = 0.5;

        music.play().catch(function(error) {
            console.log("Music could not start:", error);
        });
    }

    nextPage();
}

/* =========================================
   SHOW PAGE
========================================= */

function showPage(pageNumber) {

    // Safety check
    if (pageNumber < 1 || pageNumber > totalPages) {
        return;
    }

    // Hide all pages
    const pages = document.querySelectorAll(".page");

    pages.forEach(function(page) {
        page.classList.remove("active-page");
    });


    // Show selected page
    const selectedPage =
        document.getElementById("page" + pageNumber);

    if (selectedPage) {

        selectedPage.classList.add("active-page");

        currentPage = pageNumber;

    }

}


/* =========================================
   NEXT PAGE
========================================= */

function nextPage() {

    if (currentPage < totalPages) {

        showPage(currentPage + 1);

    }

}


/* =========================================
   PREVIOUS PAGE
========================================= */

function previousPage() {

    if (currentPage > 1) {

        showPage(currentPage - 1);

    }

}


/* =========================================
   INITIALIZE WEBSITE
========================================= */

document.addEventListener("DOMContentLoaded", function() {

    // Make sure Page 1 is visible
    showPage(1);

});


/* =========================================
   FLOATING HEARTS
========================================= */

function createHeart() {

    const container =
        document.getElementById("hearts-container");

    if (!container) {
        return;
    }


    const heart =
        document.createElement("div");


    heart.classList.add("heart");


    // Random heart
    const hearts = [
        "❤️",
        "💕",
        "💗",
        "💖",
        "💓"
    ];

    heart.innerHTML =
        hearts[
            Math.floor(
                Math.random() * hearts.length
            )
        ];


    // Random position
    heart.style.left =
        Math.random() * 100 + "vw";


    // Random size
    const size =
        14 + Math.random() * 18;

    heart.style.fontSize =
        size + "px";


    // Random animation duration
    const duration =
        5 + Math.random() * 5;

    heart.style.animationDuration =
        duration + "s";


    container.appendChild(heart);


    // Remove after animation
    setTimeout(function() {

        heart.remove();

    }, duration * 1000);

}


/*
   Create hearts periodically
*/

setInterval(createHeart, 900);


/* =========================================
   BLOW CANDLE
========================================= */

let blownCandles = 0;

const totalCandles = 5;


function blowCandle(candle) {

    // Already blown?
    if (candle.classList.contains("blown")) {

        return;

    }


    // Blow out candle
    candle.classList.add("blown");


    blownCandles++;


    // Small sound-like visual effect
    createHeart();


    // All candles blown
    if (blownCandles >= totalCandles) {

        setTimeout(function() {

            showWishMessage();

        }, 700);

    }

}


/* =========================================
   WISH MESSAGE
========================================= */

function showWishMessage() {

    const button =
        document.getElementById("wishButton");

    const message =
        document.getElementById("wishMessage");


    if (button) {

        button.style.display = "none";

    }


    if (message) {

        message.style.display = "block";

    }


    // Celebration
    createConfetti();

}


/* =========================================
   CAKE CLICK
========================================= */

function cakeClicked() {

    const cake =
        document.querySelector(".cake");


    if (!cake) {
        return;
    }


    cake.classList.remove("cake-shake");


    // Force animation restart
    void cake.offsetWidth;


    cake.classList.add("cake-shake");

}


/* =========================================
   CONFETTI
========================================= */

function createConfetti() {

    const pieces = 60;


    for (let i = 0; i < pieces; i++) {

        const piece =
            document.createElement("div");


        piece.classList.add(
            "confetti-piece"
        );


        // Random emoji
        const symbols = [
            "❤️",
            "💕",
            "✨",
            "💖",
            "🎉"
        ];


        piece.innerHTML =
            symbols[
                Math.floor(
                    Math.random() * symbols.length
                )
            ];


        piece.style.left =
            Math.random() * 100 + "vw";


        piece.style.fontSize =
            12 + Math.random() * 18 + "px";


        piece.style.animation =
            "confettiFall " +
            (2 + Math.random() * 3) +
            "s linear forwards";


        document.body.appendChild(piece);


        setTimeout(function() {

            piece.remove();

        }, 5000);

    }

}


/* =========================================
   FINAL SURPRISE
========================================= */

function revealSurprise() {

    const message =
        document.getElementById("finalMessage");


    if (!message) {
        return;
    }


    message.style.display = "block";


    // Hide the button
    const button =
        document.querySelector(".surprise-btn");


    if (button) {

        button.style.display = "none";

    }


    // Celebration
    createConfetti();

}