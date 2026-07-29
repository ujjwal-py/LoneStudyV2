import React, { useEffect, useState } from 'react'
import Api from '../../services/Api';

function useFetch(url, params, refresh) {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async() => {
      setLoading(true);
      try {
        const response = await Api.get(url, {params: params});
        setData(response.data);
      } catch(err) {
        setError(err.message || err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [refresh]);

  return { data, error, loading};
};

export default useFetch