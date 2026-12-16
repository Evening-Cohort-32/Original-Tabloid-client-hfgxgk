import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  approvePost,
  unapprovePost,
  getPostById,
} from "../services/postService.js";
import "./Style/PostDetails.css";
import { PostReadTime } from "./PostReadTime.jsx";

export const PostDetails = ({ loggedInUser }) => {
  const { postId } = useParams();
  const [post, setPost] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    getPostById(postId).then(setPost);
  }, []);

  const handleApprove = () => {
    approvePost(postId).then(() => {
      getPostById(postId).then(setPost);
    });
  };

  const handleUnapprove = () => {
    unapprovePost(postId).then(() => {
      getPostById(postId).then(setPost);
    });
  };

  return (
    <div className="container">
      {post.headerImage ? (
        <div className="image-container">
          <img src={post.headerImage} />
        </div>
      ) : (
        ""
      )}
      <div className="post-body">
        <h1 className="title">{post.title}</h1>
        <h2 className="category">{post.category?.name}</h2>

        <div className="details">
          <h3>{post.authorUser?.userName}</h3>
          <h3>
            {new Date(post.publicationDate).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </h3>
        </div>
        <h4 className="readTime">{PostReadTime(post)}</h4>
        <h3 className="body">{post.content}</h3>
      </div>
      <button className="comments" onClick={() => navigate("comments")}>
        View Comments
      </button>
      <button className="addComment" onClick={() => navigate("addComment")}>
        Add Comment
      </button>
      {loggedInUser?.roles?.includes("Admin") && post.approved !== true && (
        <button onClick={handleApprove}>Approve</button>
      )}
      {loggedInUser?.roles?.includes("Admin") && post.approved === true && (
        <button onClick={handleUnapprove}>Unapprove</button>
      )}
    </div>
  );
};
