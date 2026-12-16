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

export const unapprovePost = (id) => {
  return fetch(`${apiUrl}/${id}/unapprove`, {
    method: "PUT",
  });
};

export const savePost = (newPost) => {
  return fetch(apiUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(newPost),
  }).then(async (res) => {
    const data = await res.json();

    if (!res.ok) {
      return { errors: data.errors || data };
    }

    return { post: data };
  });
};

export const editPost = (post) => {
  return fetch(apiUrl + `/${post.id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "Application/json",
    },
    body: JSON.stringify(post),
  }).then((res) => {
    if (!res.ok) {
      return res.json();
    }
  });
};
