import { useState } from "react";

const fetchData = async (url, options) => {
  const response = await fetch(url, options);
  const json = await response.json();
  if (!response.ok) {
    throw new Error(json.message || "Request failed");
  }
  return json;
};

const useAuthentication = () => {
  const [loading, setLoading] = useState(false);

  const postLogin = async (inputs) => {
    setLoading(true);
    try {
      const fetchOptions = {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(inputs),
      };
      const loginResult = await fetchData(
        import.meta.env.VITE_AUTH_API + "/auth/login",
        fetchOptions
      );
      console.log("loginResult", loginResult);
      return loginResult;
    } finally {
      setLoading(false);
    }
  };

  return { postLogin, loading };
};

const useUser = () => {
  const [loading, setLoading] = useState(false);

  const postUser = async (inputs) => {
    setLoading(true);
    try {
      const fetchOptions = {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(inputs),
      };
      const result = await fetchData(
        import.meta.env.VITE_AUTH_API + "/users",
        fetchOptions
      );
      console.log("postUser result", result);
      return result;
    } finally {
      setLoading(false);
    }
  };

  const getUserByToken = async (token) => {
    setLoading(true);
    try {
      const fetchOptions = {
        method: "GET",
        headers: {
          Authorization: "Bearer " + token,
        },
      };
      const result = await fetchData(
        import.meta.env.VITE_AUTH_API + "/users/token",
        fetchOptions
      );
      return result;
    } finally {
      setLoading(false);
    }
  };

  return { postUser, getUserByToken, loading };
};

const useFile = () => {
  const [loading, setLoading] = useState(false);

  const postFile = async (file, token) => {
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const fetchOptions = {
        method: "POST",
        headers: {
          Authorization: "Bearer " + token,
        },
        body: formData,
      };

      const result = await fetchData(
        import.meta.env.VITE_UPLOAD_SERVER + "/upload",
        fetchOptions
      );
      console.log("postFile result", result);
      return result;
    } finally {
      setLoading(false);
    }
  };

  return { postFile, loading };
};

const useMedia = () => {
  const [loading, setLoading] = useState(false);

  const getMedia = async () => {
    setLoading(true);
    try {
      const result = await fetchData(
        import.meta.env.VITE_MEDIA_API + "/media"
      );
      return result;
    } finally {
      setLoading(false);
    }
  };

  const postMedia = async (fileResult, inputs, token) => {
    setLoading(true);
    try {
      const mediaData = {
        title: inputs.title,
        description: inputs.description,
        filename: fileResult.data.filename,
        filesize: fileResult.data.filesize,
        media_type: fileResult.data.media_type,
      };

      const fetchOptions = {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token,
        },
        body: JSON.stringify(mediaData),
      };

      const result = await fetchData(
        import.meta.env.VITE_MEDIA_API + "/media",
        fetchOptions
      );
      console.log("postMedia result", result);
      return result;
    } finally {
      setLoading(false);
    }
  };

  return { getMedia, postMedia, loading };
};

export { useAuthentication, useUser, useFile, useMedia };
