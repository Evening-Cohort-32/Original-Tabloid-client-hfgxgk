const apiUrl = "/api/comment"

export const getPostComments = (postId) => {
  return fetch(apiUrl + `/${postId}`).then((res) => res.json())
}
