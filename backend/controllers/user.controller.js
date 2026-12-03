export const getUserProfileAndRepos = async (req, res) => {
    const { username } = req.params;
    try{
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

    res.status(200).json({ userProfile, repos });
    
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
}