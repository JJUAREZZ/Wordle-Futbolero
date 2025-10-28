import { startNewGame, checkAttempt } from "../services/gameService.js";

export function showHome(req, res) {
  res.render("home");
}

export function startGame(req, res) {
  const gameData = startNewGame();
  res.render("game", { gameData });
}

export function checkGuess(req, res) {
  const { guess } = req.body;
  const result = checkAttempt(guess);

  if (result.error) {
    return res.status(400).json(result);
  }

  return res.json(result);
}
