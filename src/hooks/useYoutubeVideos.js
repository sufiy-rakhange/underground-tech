import { useEffect, useState } from "react";
import { getLatestVideos } from "../services/youtube";

function useYouTubeVideos(maxResults = 6) {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchVideos() {
      try {
        setLoading(true);
        setError(null);

        const data = await getLatestVideos(maxResults);

        if (isMounted) {
          setVideos(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchVideos();

    return () => {
      isMounted = false;
    };
  }, [maxResults]);

  return { videos, loading, error };
}

export default useYouTubeVideos;