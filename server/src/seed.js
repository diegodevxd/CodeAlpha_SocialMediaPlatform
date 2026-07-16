import "dotenv/config";
import { connectDB } from "./config/db.js";
import User from "./models/User.js";
import Post from "./models/Post.js";

const users = [
  { name: "Ada Lovelace", username: "ada", email: "ada@codealpha.dev", password: "password123", bio: "Mathematician & first programmer." },
  { name: "Alan Turing", username: "alan", email: "alan@codealpha.dev", password: "password123", bio: "Codebreaker, computer science pioneer." },
  { name: "Grace Hopper", username: "grace", email: "grace@codealpha.dev", password: "password123", bio: "Compiler pioneer, US Navy Rear Admiral." },
];

async function seed() {
  await connectDB(process.env.MONGODB_URI);

  await Post.deleteMany({});
  await User.deleteMany({});

  const createdUsers = await User.create(users);
  const [ada, alan, grace] = createdUsers;

  ada.following = [alan._id, grace._id];
  alan.followers = [ada._id];
  grace.followers = [ada._id];
  await Promise.all([ada.save(), alan.save(), grace.save()]);

  await Post.create([
    { author: alan._id, content: "Machines can think. Fight me." },
    { author: grace._id, content: "It's easier to ask forgiveness than permission." },
    { author: ada._id, content: "Excited to be part of the CodeAlpha internship!" },
  ]);

  console.log(`Seeded ${createdUsers.length} users and 3 posts`);
  console.log("Login with e.g. ada@codealpha.dev / password123");
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
