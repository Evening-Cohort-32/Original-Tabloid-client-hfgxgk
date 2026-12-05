import { useState, useEffect } from "react";
import { getUserProfiles } from "../services/userProfileService.js";

export const UserProfiles = () => {
  const [userProfiles, setUserProfiles] = useState([]);

  const getAndSetUserProfiles = () => {
    getUserProfiles().then((profileArray) => setUserProfiles(profileArray));
  };

  useEffect(() => {
    getAndSetUserProfiles();
  }, []);

  return (
    <>
      <h2>User Profiles</h2>
      <div className="profileCollection">
        {userProfiles.map((up) => {
          return (
            <div key={up.id}>
              <p>
                <b>{up.fullName}</b>
              </p>
              <p>{up.userName}</p>
              <p>Admin Status: {up.isAdmin.toString()}</p>
              <br></br>
            </div>
          );
        })}
      </div>
    </>
  );
};
