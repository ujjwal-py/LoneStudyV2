import React, { useEffect, useState } from 'react'
import Api from '../../services/Api';

function useFetch(url) {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchData = async() => {
      setLoading(true);
      try {
        const response = await Api.get(url);
        setData(response.data);
      } catch(err) {
        setError(err.message || err);
      } finally {
        setLoading(false);
      }
  }

  useEffect(() => {
    fetchData();
  }, [url]);

  return { data, error, loading, fetchData};
};

export default useFetch