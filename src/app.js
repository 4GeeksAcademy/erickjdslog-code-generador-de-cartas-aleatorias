window.onload = function () {
    const values = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
    const suits = ["heart", "diamond", "spade", "club"];
    const icons = {
        heart: "♥",
        diamond: "♦",
        spade: "♠",
        club: "♣"
    };

    const randomValue = values[Math.floor(Math.random() * values.length)];
    const randomSuit = suits[Math.floor(Math.random() * suits.length)];

    const card = document.getElementById("pokerCard");
    card.classList.add(randomSuit);


    document.querySelector(".number").innerHTML = randomValue;


    const suitIcon = icons[randomSuit];
    document.querySelector(".top-suit").innerHTML = suitIcon;
    document.querySelector(".bottom-suit").innerHTML = suitIcon;
};
