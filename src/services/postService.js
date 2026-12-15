const apiUrl = "/api/Post"

export const getAllPosts = () => {
  return fetch(apiUrl).then((res) => res.json())
}

export const getPostById = (postId) => {
  return fetch(apiUrl + `/${postId}`).then((res) => res.json())
}

export const approvePost = (id) => {
  return fetch(`${apiUrl}/${id}/approve`, {
    method: "PUT",
  })
}

export const savePost = (newPost) => {
  return fetch(apiUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(newPost),
  }).then(async (res) => {
    const data = await res.json()

    if (!res.ok) {
      return { errors: data.errors || data }
    }

    return { post: data }
  })
}
