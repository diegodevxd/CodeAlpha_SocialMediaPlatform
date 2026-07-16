import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { postsApi } from "../api/endpoints.js";
import { useAuth } from "../context/AuthContext.jsx";
import PostCard from "../components/PostCard.jsx";

export default function PostDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");
  const [status, setStatus] = useState("loading");

  function load() {
    Promise.all([postsApi.get(id), postsApi.comments(id)])
      .then(([postRes, commentsRes]) => {
        setPost(postRes.data.data.post);
        setComments(commentsRes.data.data.comments);
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }

  useEffect(load, [id]);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!text.trim()) return;
    await postsApi.addComment(id, text);
    setText("");
    load();
  }

  if (status === "loading") return <p className="status">Loading post...</p>;
  if (status === "error" || !post) return <p className="status error">Post not found.</p>;

  return (
    <div>
      <PostCard post={post} />

      <h3>Comments</h3>
      {user && (
        <form className="post-form" onSubmit={handleSubmit}>
          <textarea
            placeholder="Write a comment..."
            maxLength={300}
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button type="submit" disabled={!text.trim()}>
            Comment
          </button>
        </form>
      )}

      <div className="comment-list">
        {comments.map((c) => (
          <div className="comment-row" key={c._id}>
            <strong>@{c.author.username}</strong>
            <p>{c.content}</p>
          </div>
        ))}
        {comments.length === 0 && <p className="status">No comments yet.</p>}
      </div>
    </div>
  );
}
