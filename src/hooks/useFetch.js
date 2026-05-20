import { useEffect, useReducer } from 'react';

const initialState = {
  data: [],
  error: '',
  loading: false,
};

function fetchReducer(state, action) {
  switch (action.type) {
    case 'loading':
      return { ...state, loading: true, error: '' };
    case 'success':
      return { data: action.payload, error: '', loading: false };
    case 'error':
      return { ...state, error: action.payload, loading: false };
    default:
      return state;
  }
}

export function useFetch(url) {
  const [state, dispatch] = useReducer(fetchReducer, initialState);

  useEffect(() => {
    const controller = new AbortController();

    async function loadData() {
      dispatch({ type: 'loading' });

      try {
        const response = await fetch(url, { signal: controller.signal });

        if (!response.ok) {
          throw new Error('No se pudo cargar la informacion solicitada');
        }

        const data = await response.json();
        dispatch({ type: 'success', payload: data });
      } catch (error) {
        if (error.name !== 'AbortError') {
          dispatch({ type: 'error', payload: error.message });
        }
      }
    }

    loadData();

    return () => {
      controller.abort();
    };
  }, [url]);

  return state;
}
