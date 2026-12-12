const apiUrl = "/api/Post";

export const getAllPosts = () => {
  return fetch(apiUrl).then((res) => res.json());
};

export const getPostById = (postId) => {
  return fetch(apiUrl + `/${postId}`).then((res) => res.json());
};

export const approvePost = (id) => {
  return fetch(`${apiUrl}/${id}/approve`, {
    method: "PUT",
  });
};
