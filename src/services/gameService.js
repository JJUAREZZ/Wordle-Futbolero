import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dataPath = path.join(__dirname, "../data/jugadores.json");
const jugadores = JSON.parse(fs.readFileSync(dataPath, "utf-8"));

let currentWord = "";
let attemptsLeft = 5;

export function startNewGame() {
  const allPlayers = [...jugadores.boca, ...jugadores.river];
  currentWord = allPlayers[Math.floor(Math.random() * allPlayers.length)].toUpperCase();
  attemptsLeft = 5;
  return { currentWordLength: currentWord.length, attemptsLeft };
}

export function checkAttempt(guess) {
  guess = guess.toUpperCase();

  if (guess.length !== currentWord.length) {
    return { error: "El apellido debe tener la misma cantidad de letras." };
  }

  let result = [];
  let wordLetters = currentWord.split("");

  for (let i = 0; i < guess.length; i++) {
    if (guess[i] === currentWord[i]) {
      result.push({ letter: guess[i], status: "correct" });
    } else if (wordLetters.includes(guess[i])) {
      result.push({ letter: guess[i], status: "present" });
    } else {
      result.push({ letter: guess[i], status: "absent" });
    }
  }

  attemptsLeft--;

  return {
    result,
    attemptsLeft,
    isWin: guess === currentWord,
    isGameOver: attemptsLeft <= 0
  };
}
