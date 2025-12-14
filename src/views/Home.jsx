import { useState, useEffect } from "react";
import { useMedia } from "../hooks/apiHooks.js";

const Home = () => {
  const [mediaItems, setMediaItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const { getMedia } = useMedia();

  useEffect(() => {
    const fetchMedia = async () => {
      try {
        const result = await getMedia();
        console.log("Full API response:", result);
        setMediaItems(Array.isArray(result) ? result : []);
      } catch (error) {
        console.error("Failed to fetch media:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchMedia();
  }, []); // Empty dependency array

  return (
    <>
      <h1>Home</h1>
      <h2>Media Gallery</h2>
      {loading ? (
        <p>Loading media...</p>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "20px" }}>
          {mediaItems.length === 0 ? (
            <p>No media items found.</p>
          ) : (
            mediaItems.map((item) => (
              <div key={item.media_id} style={{ border: "1px solid #ccc", padding: "10px", borderRadius: "5px" }}>
                {item.media_type && item.media_type.startsWith("image") ? (
                  <img
                    src={item.filename}
                    alt={item.title}
                    style={{ width: "100%", height: "200px", objectFit: "cover" }}
                    onError={(e) => {
                      console.error("Image load error:", item.filename);
                      e.target.src = "https://via.placeholder.com/200?text=Error";
                    }}
                  />
                ) : (
                  <video
                    src={item.filename}
                    style={{ width: "100%", height: "200px" }}
                    controls
                  />
                )}
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <small>Uploaded by User ID: {item.user_id}</small>
              </div>
            ))
          )}
        </div>
      )}
    </>
  );
};

export default Home;
