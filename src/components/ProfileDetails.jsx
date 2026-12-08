import { useState, useEffect } from "react";
import { getUserProfileById } from "../services/userProfileService.js";
import { useParams } from "react-router-dom";

export const ProfileDetails = () => {
  const { userProfileId } = useParams();
  const [userProfile, setUserProfile] = useState(null);

  const getAndSetUserProfile = () => {
    getUserProfileById(userProfileId).then(setUserProfile);
  };

  useEffect(() => {
    getAndSetUserProfile();
  }, []);

  return (
    <>
      {userProfile ? (
        <>
          <h2>{userProfile.userName}'s Profile</h2>
          <div className="userProfile">
            {userProfile.imageLocation ? (
              <img src={userProfile.imageLocation} />
            ) : (
              <img src="https://th-thumbnailer.cdn-si-edu.com/J_nBKr0z9kfDEPda16nvVfeCv7s=/fit-in/1200x0/https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer/Design-Decoded-Smiley-Face-631%20copy.jpg" />
            )}

            <p>
              <b>{userProfile.fullName}</b>
            </p>
            <br />
            <p>{userProfile.email}</p>
            <br />
            <p>
              Profile created on:{" "}
              {new Date(userProfile.createDateTime).toLocaleDateString(
                "en-US",
                {
                  month: "2-digit",
                  day: "2-digit",
                  year: "numeric",
                },
              )}
            </p>
            <br />
            <p>Profile Type: {userProfile.isAdmin ? "Admin" : "User"}</p>
          </div>
        </>
      ) : (
        <p>Loading...</p>
      )}
    </>
  );
};
