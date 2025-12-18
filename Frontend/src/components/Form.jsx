import axios from "axios";
import { useState } from "react";

export default function Form() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phoneno: "",
    title: "",
    description: "",
  });

  const [file, setFile] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) {
      alert("Please select a file");
      return;
    }

    const data = new FormData();
    data.append("name", formData.name);
    data.append("email", formData.email);
    data.append("phoneno", formData.phoneno);
    data.append("title", formData.title);
    data.append("description", formData.description);
    data.append("file", file);

    try {
      const res = await axios.post("http://localhost:3002/item", data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Item uploaded successfully");
      console.log(res.data);
    } catch (error) {
      console.error(error.response?.data || error.message);
      alert("Upload failed");
    }
  };

  return (
    <div className="form-container">
      <h1>Please fill all the required fields</h1>

      <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input type="text" name="name" onChange={handleChange} required />

        <label>Email</label>
        <input type="email" name="email" onChange={handleChange} required />

        <label>Phone</label>
        <input type="tel" name="phoneno" onChange={handleChange} required />

        <label>Title</label>
        <input type="text" name="title" onChange={handleChange} required />

        <label>Description</label>
        <textarea name="description" onChange={handleChange} required />

        <input
          type="file"
          name="file"
          onChange={(e) => setFile(e.target.files[0])}
          required
        />

        <input type="submit" value="Submit" />
      </form>
    </div>
  );
}
