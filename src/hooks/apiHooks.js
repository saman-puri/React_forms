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
        import.meta.env.VITE_AUTH_API + "/users",  // ✅ FIXED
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
        import.meta.env.VITE_AUTH_API + "/users/token",  // ✅ FIXED
        fetchOptions
      );
      return result;
    } finally {
      setLoading(false);
    }
  };

  return { postUser, getUserByToken, loading };
};

export { useAuthentication, useUser };
