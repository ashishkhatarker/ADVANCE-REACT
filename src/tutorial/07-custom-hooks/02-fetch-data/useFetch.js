import { useState, useEffect } from 'react';

const useFetch = (url) => {
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const resp = await fetch(url);
        if (!resp) {
          setIsError(true);
          setIsLoading(false);
          return;
        }
        const data = await resp.json();
        console.log(data);
        setData(data);
      } catch (error) {
        setIsError(true);
      }
      setIsLoading(false);
    };
   fetchData();
  }, []);

  return { data, isLoading, isError };
};
export default useFetch;