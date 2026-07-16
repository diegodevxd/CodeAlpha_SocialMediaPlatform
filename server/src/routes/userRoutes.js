import { Router } from "express";
import { getProfile, followUser, searchUsers } from "../controllers/userController.js";
import { requireAuth, optionalAuth } from "../middleware/auth.js";

const router = Router();

router.get("/search", searchUsers);
router.get("/:username", optionalAuth, getProfile);
router.post("/:id/follow", requireAuth, followUser);

export default router;
