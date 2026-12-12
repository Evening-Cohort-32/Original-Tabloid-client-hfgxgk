import { useState, useEffect } from "react";
import {
  getUserProfiles,
  deactivateUserProfile,
} from "../services/userProfileService.js";
import { Link } from "react-router-dom";

export const UserProfiles = () => {
  const [userProfiles, setUserProfiles] = useState([]);
  const [deactivatedUsers, setDeactivatedUsers] = useState([]);
  const [viewDeactivated, setViewDeactivated] = useState(false);

  const getAndSetUserProfiles = () => {
    getUserProfiles().then((profileArray) => {
      setUserProfiles(profileArray.filter((p) => p.isActive));
      setDeactivatedUsers(profileArray.filter((p) => !p.isActive));
    });
  };

  useEffect(() => {
    getAndSetUserProfiles();
  }, []);

  const confirmDeactivation = (id) => {
    const confirmation = confirm(
      "Are you sure you want to deactivate this user?",
    );
    if (confirmation) {
      deactivateUserProfile(id).then(() => getAndSetUserProfiles());
    }
  };

  const changeView = () => {
    setViewDeactivated(true);
  };

  return (
    <>
      <h2>User Profiles</h2>
      <button onClick={() => changeView()}>View Deactivated</button>
      <div className="profileCollection">
        {viewDeactivated
          ? deactivatedUsers.map((du) => {
              return (
                <div key={du.id}>
                  <p>
                    <b>{du.fullName}</b>
                  </p>
                  <p>
                    <Link to={`/userProfiles/${du.id}`}>{du.userName}</Link>
                  </p>
                  <p>Admin Status: {du.isAdmin.toString()}</p>
                  <br></br>
                  <br></br>
                  <br></br>
                </div>
              );
            })
          : userProfiles.map((up) => {
              return (
                <div key={up.id}>
                  <p>
                    <b>{up.fullName}</b>
                  </p>
                  <p>
                    <Link to={`/userProfiles/${up.id}`}>{up.userName}</Link>
                  </p>
                  <p>Admin Status: {up.isAdmin.toString()}</p>
                  <button onClick={() => confirmDeactivation(up.id)}>
                    Deactivate
                  </button>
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
