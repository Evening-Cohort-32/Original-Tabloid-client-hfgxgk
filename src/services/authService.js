const apiUrl = "/api/auth";

export const login = (email, password) => {
  return fetch(`${apiUrl}/login`, {
    method: "POST",
    credentials: "same-origin",
    headers: {
      Authorization: `Basic ${btoa(`${email}:${password}`)}`,
    },
  }).then((res) => {
    if (res.status !== 200) {
      return null;
    }
    return tryGetLoggedInUser();
  });
};

export const logout = () => {
  return fetch(`${apiUrl}/logout`);
};

export const tryGetLoggedInUser = () => {
  return fetch(`${apiUrl}/me`).then((res) => {
    return res.status === 401 ? null : res.json();
  });
};
