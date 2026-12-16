import { useEffect, useState } from "react";
import {
  changeToAdmin,
  changeToAuthor,
  getUserProfileById,
} from "../services/userProfileService.js";
import { useParams, useNavigate } from "react-router-dom";

export const EditUserProfile = () => {
  const { userProfileId } = useParams();
  const [userProfile, setUserProfile] = useState(null);
  const [roleChoice, setRoleChoice] = useState(null);

  const getAndSetUserProfile = () => {
    getUserProfileById(userProfileId).then(setUserProfile);
  };

  useEffect(() => {
    getAndSetUserProfile();
  }, []);

  const navigate = useNavigate();
  const handleCancel = () => {
    navigate("/userProfiles");
  };

  const handleSave = () => {
    if (!roleChoice || roleChoice === "empty") {
      window.alert("Please choose a role.");
    } else if (roleChoice === "author") {
      changeToAuthor(userProfileId);
      navigate("/userProfiles");
    } else if (roleChoice === "admin") {
      changeToAdmin(userProfileId);
      navigate("/userProfiles");
    }
  };

  if (!userProfile) {
    return <p>Loading...</p>;
  } else {
    return (
      <>
        <label for="editRole">Choose a role for {userProfile.fullName}:</label>

        <select
          name="editRole"
          id="editRole"
          onChange={(e) => {
            setRoleChoice(e.target.value);
          }}
        >
          <option value="empty">Please choose an option.</option>
          <option value="author">Author</option>
          <option value="admin">Admin</option>
        </select>
        <button onClick={() => handleSave()}>Save</button>
        <button onClick={() => handleCancel()}>Cancel</button>
      </>
    );
  }
};
