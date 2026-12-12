import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { deleteTag, getAllTags } from "../services/tagService.js";

export const Tags = () => {
  const [tags, setTags] = useState([]);

  const loadTags = () => {
    getAllTags().then(setTags);
  };

  useEffect(() => {
    loadTags();
  }, []);

  const removeTag = (tagId) => {
    if (window.confirm("Are you sure you want to delete this tag?")) {
      deleteTag(tagId).then(loadTags);
    }
  };

  return (
    <div className="container">
      <h2>Tags</h2>
      <Link className="btn btn-primary mb-3" to="/tags/create">
        Create Tag
      </Link>
      <div>
        {tags.map((tag) => (
          <div key={tag.id} className="d-flex align-items-center gap-2 mb-2">
            <strong>{tag.name}</strong>
            <Link className="btn btn-secondary" to={`/tags/${tag.id}/edit`}>
              Edit
            </Link>
            <button
              className="btn btn-danger"
              onClick={() => removeTag(tag.id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
