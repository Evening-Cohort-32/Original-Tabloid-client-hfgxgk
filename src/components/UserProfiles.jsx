import { useState, useEffect } from "react";
import { getUserProfiles } from "../services/userProfileService.js";
import { Link } from "react-router-dom";

export const UserProfiles = () => {
  const [userProfiles, setUserProfiles] = useState([]);

  const getAndSetUserProfiles = () => {
    getUserProfiles().then((profileArray) => setUserProfiles(profileArray));
  };

  useEffect(() => {
    getAndSetUserProfiles();
  }, []);

  const confirmDeactivation = () => {
    let confirmation = confirm(
      "Are you sure you want to deactivate this user?",
    );
  };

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
              <p>
                <Link to={`/userProfiles/${up.id}`}>{up.userName}</Link>
              </p>
              <p>Admin Status: {up.isAdmin.toString()}</p>
              <button onClick="confirmDeactivation()">Deactivate</button>
              <br></br>
              <br></br>
              <br></br>
            </div>
          );
        })}
      </div>
    </>
  );
};
