import { useEffect, useState, type FormEvent } from "react";
import Navbar from "../components/Navbar";
import { useAuth } from "../utlities/AuthContext";
import { editUser } from "../services/userServices";

const Profile = () => {
  const { authInfo } = useAuth();

  const [isEditing, setIsEditing] = useState(false);

  const [initUser] = useState({
    name: authInfo.name,
    email: authInfo.email,
    password: authInfo.password
  });

  const [updatedUser, setUpdatedUser] = useState({
    name: authInfo.name,
    email: authInfo.email,
    password: authInfo.password
  });

  useEffect(() => {
    if (
      updatedUser.name === initUser.name &&
      updatedUser.email === initUser.email &&
      updatedUser.password === initUser.password
    ) {
      setIsEditing(false);
    } else {
      setIsEditing(true);
    }
  }, [updatedUser]);

  const onChange = (e: FormEvent) => {
    setUpdatedUser({
      ...updatedUser,
      [(e.target as HTMLInputElement).name]: (e.target as HTMLInputElement).value
    });
  };

  const handleEdit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      await editUser(updatedUser, authInfo._id);
      alert("Profile updated successfully!");
    } catch (err) {
      console.error(err);
      alert("Error updating profile");
    } finally {
      setIsEditing(false);
    }
  };

  return (
    <div>
          <Navbar />
    <div className="bg-[#1A1A1A] min-h-screen text-[#F5F5F5] flex flex-col items-center">

      <div className="max-w-3xl w-full p-6 flex flex-col gap-6 mt-6">
        <div className="flex items-center gap-4">
          <h1 className="text-4xl font-bold text-[#EF4444]">Profile</h1>
          {authInfo.isAdmin && (
            <span className="p-2 rounded-full bg-amber-400 text-[#1A1A1A] text-2xl">👑</span>
          )}
        </div>

        <form
          onSubmit={handleEdit}
          className="flex flex-col gap-4 p-6 bg-[#2C2C2C] rounded-2xl shadow-lg"
        >
          <input
            onChange={onChange}
            name="name"
            type="text"
            value={updatedUser.name}
            className="p-3 rounded-lg bg-[#1A1A1A] border border-gray-600 focus:border-[#EF4444] outline-none text-[#F5F5F5]"
            placeholder="Name"
          />
          <input
            onChange={onChange}
            name="email"
            type="email"
            value={updatedUser.email}
            className="p-3 rounded-lg bg-[#1A1A1A] border border-gray-600 focus:border-[#EF4444] outline-none text-[#F5F5F5]"
            placeholder="Email"
          />
          <input
            onChange={onChange}
            name="password"
            type="password"
            value={updatedUser.password}
            className="p-3 rounded-lg bg-[#1A1A1A] border border-gray-600 focus:border-[#EF4444] outline-none text-[#F5F5F5]"
            placeholder="Password"
          />

          <button
            type="submit"
            disabled={!isEditing}
            className={`p-3 rounded-lg font-semibold shadow-sm hover:shadow-md transition duration-200 ${
              isEditing
                ? "bg-[#EF4444] hover:bg-[#B91C1C] text-white"
                : "bg-gray-600 text-gray-400 cursor-not-allowed"
            }`}
          >
            Edit Profile
          </button>
        </form>
      </div>
    </div>
    </div>
  );
};

export default Profile;
