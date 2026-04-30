import express from "express"
import { login, signUp, getAllUsers } from "../controllers/authController.js"
import { loginValidator, signUpReqValidator } from "../validators/authValidator.js"
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router()

router.post("/signup", signUpReqValidator, signUp)
router.post("/login", loginValidator, login)
router.get("/users", protect, authorize("admin"), getAllUsers);

export default router