import dns from "node:dns";
import mongoose from "mongoose";

// Some local/dev networks leave Node's resolver pointing at a non-functional
// DNS server, which breaks the SRV lookup that mongodb+srv:// URIs rely on.
// Forcing public resolvers here fixes that without touching system config.
dns.setServers(["8.8.8.8", "1.1.1.1"]);

export async function connectDB(uri) {
  mongoose.set("strictQuery", true);
  await mongoose.connect(uri);
  console.log(`MongoDB connected: ${mongoose.connection.host}`);
}
