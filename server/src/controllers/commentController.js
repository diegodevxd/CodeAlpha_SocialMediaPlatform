import Comment from "../models/Comment.js";
import Post from "../models/Post.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const listComments = asyncHandler(async (req, res) => {
  const comments = await Comment.find({ post: req.params.postId })
    .populate("author", "name username avatarUrl")
    .sort({ createdAt: 1 });
  res.json({ success: true, data: { comments } });
});

export const createComment = asyncHandler(async (req, res) => {
  const { content } = req.body;
  if (!content) throw new ApiError(400, "content is required");

  const post = await Post.findById(req.params.postId);
  if (!post) throw new ApiError(404, "Post not found");

  const comment = await Comment.create({ post: post._id, author: req.user._id, content });
  await comment.populate("author", "name username avatarUrl");

  res.status(201).json({ success: true, data: { comment } });
});

export const deleteComment = asyncHandler(async (req, res) => {
  const comment = await Comment.findById(req.params.id);
  if (!comment) throw new ApiError(404, "Comment not found");
  if (!comment.author.equals(req.user._id)) throw new ApiError(403, "Not allowed");

  await comment.deleteOne();
  res.json({ success: true, data: null });
});
