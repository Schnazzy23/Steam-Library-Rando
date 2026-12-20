const games = [
    "Counter-Strike 2",
    "Dota 2",
    "Portal 2",
    "Hades",
    "Stardew Valley",
    "Terraria"
];

const randomizeButton = document.getElementById("randomize-button");
const randomGame = document.getElementById("random-game");

randomizeButton.addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * games.length);
    randomGame.textContent = `Random game: ${games[randomIndex]}`;
});