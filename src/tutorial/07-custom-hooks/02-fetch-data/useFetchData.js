import { useState, useEffect } from 'react';

const useFetchData = (url) => {
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const resp = await fetch(url);
        if (!resp) {
          setIsError(true);
          setIsLoading(false);
          return;
        }
        const user = await resp.json();
        console.log(user);
        setUser(user);
      } catch (error) {
        setIsError(true);
      }
      setIsLoading(false);
    };
    fetchUser();
  }, []);

  return { user, isLoading, isError };
};
export default useFetchData;
