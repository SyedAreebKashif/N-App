import { useState } from "react";
import axios from "axios";

const CreateNotes = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [msg, setMsg] = useState("");

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:3000/api/notes/create",
        { title, description },
      );
      setMsg(response.data.message);
      setTitle("");
      setDescription("");
    } catch (err) {
      setMsg(err.response?.data?.message);
    }
  };
  return (
    <div>
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
      >
        <input
          type="text"
          placeholder="Enter title"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />
        <input
          type="text"
          placeholder="Enter Description"
          value={description}
          onChange={(e) => {
            setDescription(e.target.value);
          }}
        />
        <button type="submit">Submit Note</button>
      </form>
      {msg && <p>{msg}</p>}
    </div>
  );
};

export default CreateNotes;
