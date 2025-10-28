import { Router } from "express";
import { showHome, startGame, checkGuess } from "../controllers/gameController.js";

const router = Router();

router.get("/", showHome);
router.post("/start", startGame);
router.post("/guess", checkGuess);

export default router;
