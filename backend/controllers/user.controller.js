import User from "../models/user.model.js";

export const getUserProfileAndRepos = async (req, res) => {
    const { username } = req.params;
    try{
    if (!/^[a-zA-Z0-9-]+$/.test(username)) {
      return res.status(400).json({ message: "Invalid GitHub username" });
    }
    const userProfileResponse = await fetch(`https://api.github.com/users/${username}`, {
        headers: {
            authorization: `token ${process.env.GITHUB_API_KEY}`,
        },
    });
    const userProfile = await userProfileResponse.json();   

    const reposResponse = await fetch(`https://api.github.com/users/${username}/repos`, {
        headers: {
            authorization: `token ${process.env.GITHUB_API_KEY}`,
        },
    });
    const repos = await reposResponse.json();

    if (!userProfileResponse.ok) {
      return res.status(userProfileResponse.status).json({
        message: userProfile.message || "GitHub user not found",
      });
    }

    res.status(200).json({ userProfile, repos });
    
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
}

export const likeProfile = async (req, res) => {
  const { username } = req.params;

  try {
    if (!req.user || req.user.username === username) {
      return res.status(400).json({ message: "Cannot like this profile" });
    }

    const targetUser = await User.findOne({ username });
    if (!targetUser) {
      return res.status(404).json({ message: "GitHub user not a member" });
    }

    const alreadyLiked = req.user.likedProfiles?.includes(username);
    if (alreadyLiked) {
      return res.status(409).json({ message: "Profile already liked" });
    }

    req.user.likedProfiles.push(username);
    await req.user.save();

    targetUser.likedBy.push({
      username: req.user.username,
      avatarUrl: req.user.avatarUrl,
    });
    await targetUser.save();

    res.status(200).json({ message: "Profile liked" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

export const getLikes = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    res.status(200).json({ likedBy: user?.likedBy || [] });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};