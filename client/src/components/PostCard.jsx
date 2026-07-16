import { Link } from "react-router-dom";
import { useState } from "react";
import { postsApi } from "../api/endpoints.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function PostCard({ post }) {
  const { user } = useAuth();
  const [likesCount, setLikesCount] = useState(post.likesCount);
  const [likedByMe, setLikedByMe] = useState(post.likedByMe);

  async function handleLike() {
    if (!user) return;
    const res = await postsApi.like(post._id);
    setLikesCount(res.data.data.likesCount);
    setLikedByMe(res.data.data.likedByMe);
  }

  return (
    <article className="post-card">
      <div className="post-header">
        <Link to={`/u/${post.author.username}`} className="post-author">
          {post.author.name} <span className="muted">@{post.author.username}</span>
        </Link>
        <span className="muted">{new Date(post.createdAt).toLocaleDateString()}</span>
      </div>
      <Link to={`/posts/${post._id}`} className="post-content">
        <p>{post.content}</p>
        {post.imageUrl && <img src={post.imageUrl} alt="" />}
      </Link>
      <div className="post-actions">
        <button className={likedByMe ? "liked" : ""} onClick={handleLike} disabled={!user}>
          {likedByMe ? "♥" : "♡"} {likesCount}
        </button>
        <Link to={`/posts/${post._id}`}>Comments</Link>
      </div>
    </article>
  );
}
