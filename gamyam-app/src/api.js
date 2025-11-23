// src/api.js
export const BASE_URL = 'https://jsonplaceholder.typicode.com';

export const fetchAPI = async (endpoint, dispatch, maxRetries = 3) => {
  let attempt = 0;
  while (attempt < maxRetries) {
    try {
      const response = await fetch(`${BASE_URL}${endpoint}`);
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return await response.json();
    } catch (error) {
      attempt++;
      if (attempt >= maxRetries) {
        dispatch({ type: 'SET_ERROR', payload: `Failed to fetch ${endpoint} after ${maxRetries} attempts. ${error.message}` });
        throw error; 
      }
      await new Promise(resolve => setTimeout(resolve, 2 ** attempt * 500));
    }
  }
};
