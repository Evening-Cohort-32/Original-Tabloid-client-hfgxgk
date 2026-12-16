const apiUrl = "/api/UserProfile";

export const getUserProfiles = () => {
  return fetch(apiUrl).then((res) => res.json());
};

export const getUserProfileById = (id) => {
  return fetch(`${apiUrl}/${id}`).then((res) => res.json());
};

export const deactivateUserProfile = (id) => {
  return fetch(`${apiUrl}/${id}/Deactivate`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(),
  });
};

export const reactivateUserProfile = (id) => {
  return fetch(`${apiUrl}/${id}/Reactivate`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(),
  });
};

export const changeToAdmin = (id) => {
  return fetch(`${apiUrl}/${id}/ChangeToAdmin`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(),
  });
};

export const changeToAuthor = (id) => {
  return fetch(`${apiUrl}/${id}/ChangeToAuthor`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(),
  });
};
