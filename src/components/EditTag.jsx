import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getTagById, updateTag } from "../services/tagService.js";

export const EditTag = () => {
  const { tagId } = useParams();
  const [name, setName] = useState("");
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    getTagById(tagId).then((tag) => setName(tag.name ?? ""));
  }, [tagId]);

  const saveTag = (event) => {
    event.preventDefault();
    updateTag(tagId, { name }).then((response) => {
      if (response?.errors) {
        setErrors(response.errors);
      } else if (response?.name) {
        navigate("/tags");
      }
    });
  };

  return (
    <div className="container">
      <h2>Edit Tag</h2>
      <form onSubmit={saveTag}>
        <div className="mb-3">
          <label className="form-label" htmlFor="tag-name">
            Name
          </label>
          <input
            id="tag-name"
            className="form-control"
            type="text"
            maxLength="50"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
        </div>
        {Object.entries(errors).map(([key, messages]) => (
          <p key={key} className="text-danger">
            {key}: {Array.isArray(messages) ? messages.join(", ") : messages}
          </p>
        ))}
        <button className="btn btn-primary" type="submit">
          Save
        </button>
      </form>
    </div>
  );
};
