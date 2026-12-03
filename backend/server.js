import express from "express";
import "dotenv/config";
import passport from "passport"
import session from "express-session"
import cors from "cors";
import dns from "node:dns"

dns.setServers(["8.8.8.8", "1.1.1.1"])

import "./passport/github.auth.js"
import { connectDB } from "./config/db.js";
import userRoutes from "./routes/user.route.js";
import exploreRoutes from "./routes/explore.route.js";

const app = express();
const PORT = process.env.PORT || 6000;

app.use(express.json());
app.use(
  session({ secret: "keyboard cat", resave: false, saveUninitialized: false }),
);
// Initialize Passport!  Also use passport.session() middleware, to support
// persistent login sessions (recommended).
app.use(passport.initialize());
app.use(passport.session());
app.use(cors(
    
));

app.use("/api/v1/auth")
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/explore", exploreRoutes);

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`.green.bold);
    });
  } catch (error) {
    console.error(`Error starting server: ${error.message}`.red.bold);
    process.exit(1);
  }
}

startServer();