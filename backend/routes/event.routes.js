import express from "express";

import {
    addEvent,
    getEvents,
    deleteEvent
} from "../controllers/event.controller.js";

const router = express.Router();

router.post("/", addEvent);
router.get("/", getEvents);
router.delete("/:id", deleteEvent);

export default router;