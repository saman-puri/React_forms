import { useState, useEffect } from "react";
import { useUser } from "../hooks/apiHooks.js";

const Profile = () => {
  const { getUserByToken } = useUser();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem("token");
      if (token) {
        try {
          const userData = await getUserByToken(token);
          setUser(userData);
        } catch (error) {
          console.error("Failed to fetch user", error);
        }
      }
    };
    fetchUser();
  }, []);

  if (!user) {
    return <h1>Please log in to view profile</h1>;
  }

  return (
    <>
      <h1>Profile</h1>
      <p>Username: {user.username}</p>
      <p>Email: {user.email}</p>
      <p>User ID: {user.user_id}</p>
    </>
  );
};

export default Profile;
