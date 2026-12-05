import { useState, useEffect } from "react";
import { getAllPosts } from "../services/postService.js";

export const Posts = () => {
  const [posts, setPosts] = useState([]);

  const getAndSetPosts = () => {
    getAllPosts().then((postsArray) => setPosts(postsArray));
  };

  useEffect(() => {
    getAndSetPosts();
  }, []);

  return (
    <>
      <h2>Posts</h2>
      <div className="postCollection">
        {posts.map((post) => {
          return (
            <div key={post.id}>
              <p>
                <b>{post.title}</b>
              </p>
              <p>by {post.authorUser.username}</p>
              <p>Category: {post.categoryId}</p>
              <br></br>
            </div>
          );
        })}
      </div>
    </>
  );
};
