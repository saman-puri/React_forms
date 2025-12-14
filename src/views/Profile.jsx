import { useUserContext } from "../hooks/contextHooks.js";

const Profile = () => {
  const { user } = useUserContext();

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
