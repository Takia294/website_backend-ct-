import express from "express"
import auth from "../middleware/authMiddleware.js"
import role from "../middleware/roleMiddleware.js"
import { getMe, getAllUsers } from "../controllers/userController.js"

const router = express.Router()

router.get("/me", auth, getMe)
router.get("/", auth, role("admin"), getAllUsers)

export default router
