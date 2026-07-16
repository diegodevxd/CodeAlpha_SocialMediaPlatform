import { Router } from "express";
import { getFeed, createPost, getPost, toggleLike, deletePost } from "../controllers/postController.js";
import { listComments, createComment } from "../controllers/commentController.js";
import { requireAuth, optionalAuth } from "../middleware/auth.js";

const router = Router();

router.get("/", optionalAuth, getFeed);
router.post("/", requireAuth, createPost);
router.get("/:id", optionalAuth, getPost);
router.delete("/:id", requireAuth, deletePost);
router.post("/:id/like", requireAuth, toggleLike);

router.get("/:postId/comments", listComments);
router.post("/:postId/comments", requireAuth, createComment);

export default router;
