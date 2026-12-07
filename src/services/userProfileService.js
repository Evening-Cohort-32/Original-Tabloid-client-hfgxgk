const apiUrl = "/api/UserProfile";

export const getUserProfiles = () => {
  return fetch(apiUrl).then((res) => res.json());
};
