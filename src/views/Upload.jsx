import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useForm from "../hooks/formHooks.jsx";
import { useFile, useMedia } from "../hooks/apiHooks.js";

const Upload = () => {
  const [file, setFile] = useState(null);
  const navigate = useNavigate();
  const { postFile } = useFile();
  const { postMedia } = useMedia();

  const initValues = {
    title: "",
    description: "",
  };

  const doUpload = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token || !file) {
        alert("Please login and select a file");
        return;
      }

      // Upload file to file server
      const fileResult = await postFile(file, token);
      console.log("fileResult", fileResult);

      // Post media metadata to media API
      const mediaResult = await postMedia(fileResult, inputs, token);
      console.log("mediaResult", mediaResult);

      alert("Upload successful!");
      navigate("/");
    } catch (e) {
      console.log(e.message);
      alert("Upload failed: " + e.message);
    }
  };

  const { inputs, handleInputChange, handleSubmit } = useForm(
    doUpload,
    initValues
  );

  const handleFileChange = (evt) => {
    if (evt.target.files) {
      console.log(evt.target.files[0]);
      setFile(evt.target.files[0]);
    }
  };

  return (
    <>
      <h1>Upload</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="title">Title</label>
          <input
            name="title"
            type="text"
            id="title"
            onChange={handleInputChange}
          />
        </div>
        <div>
          <label htmlFor="description">Description</label>
          <textarea
            name="description"
            rows={5}
            id="description"
            onChange={handleInputChange}
          ></textarea>
        </div>
        <div>
          <label htmlFor="file">File</label>
          <input
            name="file"
            type="file"
            id="file"
            accept="image/*, video/*"
            onChange={handleFileChange}
          />
        </div>
        <img
          src={
            file
              ? URL.createObjectURL(file)
              : "https://via.placeholder.com/200?text=Choose+image"
          }
          alt="preview"
          width="200"
        />
        <button
          type="submit"
          disabled={file && inputs.title && inputs.title.length > 3 ? false : true}
        >
          Upload
        </button>
      </form>
    </>
  );
};

export default Upload;
