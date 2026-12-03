import passport from "passport";
import "dotenv/config";
import { Strategy as GitHubStrategy } from "passport-github2";
import User from "../models/user.model.js";

passport.serializeUser(function (user, done) {
  done(null, user._id);
});

passport.deserializeUser(async function (id, done) {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (error) {
    done(error);
  }
});

// Use the GitHubStrategy within Passport.
//   Strategies in Passport require a `verify` function, which accept
//   credentials (in this case, an accessToken, refreshToken, and GitHub
//   profile), and invoke a callback with a user object.
passport.use(
  new GitHubStrategy(
    {
      clientID: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
      callbackURL: process.env.GITHUB_CALLBACK_URL,
    },
    async function (accessToken, refreshToken, profile, done) {
      try {
        let user = await User.findOne({ username: profile.username });
        if (!user) {
          user = await User.create({
            name: profile.displayName || "",
            username: profile.username,
            profileUrl: profile.profileUrl,
            avatarUrl: profile.photos?.[0]?.value || "",
            likedProfiles: [],
            likedBy: [],
          });
        }
        done(null, user);
      } catch (error) {
        done(error);
      }
    },
  ),
);
