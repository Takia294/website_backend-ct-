import express from "express"
import auth from "../middleware/authMiddleware.js"
import role from "../middleware/roleMiddleware.js"
import {
  createEvent,
  getAllEvents,
  getMyEvents,
  getEventById,
  updateEventStatus
} from "../controllers/eventController.js"

const router = express.Router()

router.post("/", auth, createEvent)
router.get("/my-events", auth, getMyEvents)
router.get("/", auth, role("admin"), getAllEvents)
router.get("/:id", auth, role("admin"), getEventById)
router.patch("/:id/status", auth, role("admin"), updateEventStatus)

export default router
