import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createTag } from "../services/tagService.js";

export const CreateTag = () => {
  const [name, setName] = useState("");
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const saveTag = (event) => {
    event.preventDefault();
    createTag({ name }).then((response) => {
      if (response?.errors) {
        setErrors(response.errors);
      } else if (response?.name) {
        navigate("/tags");
      }
    });
  };

  return (
    <div className="container">
      <h2>Create Tag</h2>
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
