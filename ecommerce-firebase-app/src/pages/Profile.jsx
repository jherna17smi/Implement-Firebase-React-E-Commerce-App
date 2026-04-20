import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getUserProfile, updateUserProfile, deleteCurrentUserAccount } from "../services/authService";

export default function Profile() {
  const { currentUser } = useAuth();
  const [profile, setProfile] = useState({ name: "", address: "" });

  useEffect(() => {
    const loadProfile = async () => {
      if (!currentUser) return;
      const data = await getUserProfile(currentUser.uid);
      if (data) {
        setProfile({
          name: data.name || "",
          address: data.address || ""
        });
      }
    };
    loadProfile();
  }, [currentUser]);

  const handleUpdate = async () => {
    await updateUserProfile(currentUser.uid, profile);
    alert("Profile updated");
  };

  const handleDelete = async () => {
    try {
      await deleteCurrentUserAccount();
      alert("Account deleted");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div>
      <h2>Profile</h2>
      <input
        value={profile.name}
        onChange={(e) => setProfile({ ...profile, name: e.target.value })}
        placeholder="Name"
      />
      <input
        value={profile.address}
        onChange={(e) => setProfile({ ...profile, address: e.target.value })}
        placeholder="Address"
      />
      <button onClick={handleUpdate}>Update Profile</button>
      <button onClick={handleDelete}>Delete Account</button>
    </div>
  );
}