import { useEffect, useState } from "react";
import {
  changeToAdmin,
  changeToAuthor,
  getUserProfileById,
} from "../services/userProfileService.js";
import { useParams } from "react-router-dom";

export const EditUserProfile = () => {
  const { userProfileId } = useParams();
  const [userProfile, setUserProfile] = useState(null);

  const getAndSetUserProfile = () => {
    getUserProfileById(userProfileId).then(setUserProfile);
  };

  useEffect(() => {
    getAndSetUserProfile();
  }, []);

  return <>Test.</>;
};
