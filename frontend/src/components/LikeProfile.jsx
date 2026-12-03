import { useState } from "react";
import { FaHeart } from "react-icons/fa";
import toast from "react-hot-toast";
import { useAuthContext } from "../context/AuthContext";

const LikeProfile = ({ userProfile }) => {
  const { authUser } = useAuthContext();
  const [liking, setLiking] = useState(false);

  const handleLike = async () => {
    if (!authUser) {
      toast.error("Login to like this profile");
      return;
    }
    if (!userProfile?.login || authUser.username === userProfile.login) {
      toast.error("Cannot like this profile");
      return;
    }

    setLiking(true);
    try {
      const res = await fetch(`/api/v1/users/like/${encodeURIComponent(userProfile.login)}`, {
        method: "POST",
        credentials: "include",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to like profile");
      toast.success("Profile liked");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLiking(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleLike}
      disabled={liking}
      className="flex items-center gap-2 rounded-md border border-pink-400 bg-glass p-2 text-xs font-medium disabled:cursor-not-allowed disabled:opacity-60"
    >
      <FaHeart className="text-pink-500" />
      {liking ? "Liking..." : "Like Profile"}
    </button>
  );
};

export default LikeProfile;
