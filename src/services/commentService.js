const apiUrl = "/api/comment"

export const getPostComments = (postId) => {
  return fetch(apiUrl + `/${postId}`).then((res) => res.json())
}

export const createComment = (comment) => {
  return fetch(apiUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(comment),
  }).then((res) => res.json())
}

export const deleteComment = (commentId) => {
  return fetch(`${apiUrl}/${commentId}`, {
    method: "DELETE"
  })
}
