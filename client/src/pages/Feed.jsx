import { useEffect, useState } from "react";
import { postsApi } from "../api/endpoints.js";
import { useAuth } from "../context/AuthContext.jsx";
import PostCard from "../components/PostCard.jsx";

export default function Feed() {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [content, setContent] = useState("");
  const [status, setStatus] = useState("loading");
  const [posting, setPosting] = useState(false);

  function loadFeed() {
    setStatus("loading");
    postsApi
      .feed()
      .then((res) => {
        setPosts(res.data.data.posts);
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }

  useEffect(loadFeed, [user]);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!content.trim()) return;
    setPosting(true);
    try {
      await postsApi.create({ content });
      setContent("");
      loadFeed();
    } finally {
      setPosting(false);
    }
  }

  return (
    <div>
      <h1>{user ? "Your Feed" : "Recent Posts"}</h1>

      {user && (
        <form className="post-form" onSubmit={handleSubmit}>
          <textarea
            placeholder="What's happening?"
            maxLength={500}
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          <button type="submit" disabled={posting || !content.trim()}>
            Post
          </button>
        </form>
      )}

      {status === "loading" && <p className="status">Loading feed...</p>}
      {status === "error" && <p className="status error">Could not load feed.</p>}
      {status === "ready" && posts.length === 0 && (
        <p className="status">No posts yet. {user ? "Follow people or write the first post!" : ""}</p>
      )}

      <div className="post-list">
        {posts.map((post) => (
          <PostCard post={post} key={post._id} />
        ))}
      </div>
    </div>
  );
}
