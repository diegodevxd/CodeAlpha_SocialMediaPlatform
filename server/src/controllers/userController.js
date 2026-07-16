import User from "../models/User.js";
import Post from "../models/Post.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

function publicProfile(user) {
  return {
    id: user._id,
    name: user.name,
    username: user.username,
    bio: user.bio,
    avatarUrl: user.avatarUrl,
    followersCount: user.followers.length,
    followingCount: user.following.length,
  };
}

export const getProfile = asyncHandler(async (req, res) => {
  const user = await User.findOne({ username: req.params.username.toLowerCase() });
  if (!user) throw new ApiError(404, "User not found");

  const rawPosts = await Post.find({ author: user._id }).sort({ createdAt: -1 });
  const posts = rawPosts.map((post) => ({
    _id: post._id,
    content: post.content,
    imageUrl: post.imageUrl,
    likesCount: post.likes.length,
    likedByMe: req.user ? post.likes.some((id) => id.equals(req.user._id)) : false,
    createdAt: post.createdAt,
  }));
  const isFollowing = req.user ? user.followers.some((id) => id.equals(req.user._id)) : false;

  res.json({ success: true, data: { user: publicProfile(user), posts, isFollowing } });
});

export const followUser = asyncHandler(async (req, res) => {
  const target = await User.findById(req.params.id);
  if (!target) throw new ApiError(404, "User not found");
  if (target._id.equals(req.user._id)) throw new ApiError(400, "You cannot follow yourself");

  const alreadyFollowing = target.followers.some((id) => id.equals(req.user._id));
  if (alreadyFollowing) {
    target.followers = target.followers.filter((id) => !id.equals(req.user._id));
    req.user.following = req.user.following.filter((id) => !id.equals(target._id));
  } else {
    target.followers.push(req.user._id);
    req.user.following.push(target._id);
  }

  await target.save();
  await req.user.save();

  res.json({ success: true, data: { following: !alreadyFollowing } });
});

export const searchUsers = asyncHandler(async (req, res) => {
  const { q = "" } = req.query;
  const users = await User.find({
    $or: [{ username: new RegExp(q, "i") }, { name: new RegExp(q, "i") }],
  }).limit(20);
  res.json({ success: true, data: { users: users.map(publicProfile) } });
});
