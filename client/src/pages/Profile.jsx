import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { usersApi } from "../api/endpoints.js";
import { useAuth } from "../context/AuthContext.jsx";
import PostCard from "../components/PostCard.jsx";

export default function Profile() {
  const { username } = useParams();
  const { user: me } = useAuth();
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [isFollowing, setIsFollowing] = useState(false);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    setStatus("loading");
    usersApi
      .profile(username)
      .then((res) => {
        setProfile(res.data.data.user);
        setPosts(res.data.data.posts);
        setIsFollowing(res.data.data.isFollowing);
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }, [username]);

  async function handleFollow() {
    const res = await usersApi.follow(profile.id);
    setIsFollowing(res.data.data.following);
    setProfile((p) => ({
      ...p,
      followersCount: p.followersCount + (res.data.data.following ? 1 : -1),
    }));
  }

  if (status === "loading") return <p className="status">Loading profile...</p>;
  if (status === "error" || !profile) return <p className="status error">User not found.</p>;

  const isMe = me && me.username === profile.username;

  return (
    <div>
      <div className="profile-header">
        <div>
          <h1>{profile.name}</h1>
          <p className="muted">@{profile.username}</p>
          {profile.bio && <p>{profile.bio}</p>}
          <p className="muted">
            {profile.followersCount} followers · {profile.followingCount} following
          </p>
        </div>
        {!isMe && me && (
          <button onClick={handleFollow}>{isFollowing ? "Unfollow" : "Follow"}</button>
        )}
      </div>

      <h3>Posts</h3>
      <div className="post-list">
        {posts.map((post) => (
          <PostCard post={{ ...post, author: profile }} key={post._id} />
        ))}
        {posts.length === 0 && <p className="status">No posts yet.</p>}
      </div>
    </div>
  );
}
