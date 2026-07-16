import Post from "../models/Post.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

function serializePost(post, userId) {
  return {
    _id: post._id,
    content: post.content,
    imageUrl: post.imageUrl,
    author: post.author,
    likesCount: post.likes.length,
    likedByMe: userId ? post.likes.some((id) => id.equals(userId)) : false,
    createdAt: post.createdAt,
  };
}

export const getFeed = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10 } = req.query;
  const skip = (Number(page) - 1) * Number(limit);

  let authorFilter = {};
  if (req.user) {
    const ids = [...req.user.following, req.user._id];
    authorFilter = { author: { $in: ids } };
  }

  const [posts, total] = await Promise.all([
    Post.find(authorFilter)
      .populate("author", "name username avatarUrl")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit)),
    Post.countDocuments(authorFilter),
  ]);

  res.json({
    success: true,
    data: {
      posts: posts.map((p) => serializePost(p, req.user?._id)),
      total,
      page: Number(page),
      pages: Math.ceil(total / Number(limit)),
    },
  });
});

export const createPost = asyncHandler(async (req, res) => {
  const { content, imageUrl } = req.body;
  if (!content) throw new ApiError(400, "content is required");

  const post = await Post.create({ author: req.user._id, content, imageUrl });
  await post.populate("author", "name username avatarUrl");

  res.status(201).json({ success: true, data: { post: serializePost(post, req.user._id) } });
});

export const getPost = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id).populate("author", "name username avatarUrl");
  if (!post) throw new ApiError(404, "Post not found");
  res.json({ success: true, data: { post: serializePost(post, req.user?._id) } });
});

export const toggleLike = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) throw new ApiError(404, "Post not found");

  const alreadyLiked = post.likes.some((id) => id.equals(req.user._id));
  if (alreadyLiked) {
    post.likes = post.likes.filter((id) => !id.equals(req.user._id));
  } else {
    post.likes.push(req.user._id);
  }
  await post.save();

  res.json({ success: true, data: { likesCount: post.likes.length, likedByMe: !alreadyLiked } });
});

export const deletePost = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) throw new ApiError(404, "Post not found");
  if (!post.author.equals(req.user._id)) throw new ApiError(403, "Not allowed");

  await post.deleteOne();
  res.json({ success: true, data: null });
});
