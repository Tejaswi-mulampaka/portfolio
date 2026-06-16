import express from "express";
import { createMessage } from "../controllers/messageController.js";

const router = express.Router();

// POST request to save message
router.post("/", createMessage);

export default router;