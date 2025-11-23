// src/reducer.js
export const ACTION_TYPES = {
  SET_LOADING: 'SET_LOADING',
  SET_DATA: 'SET_DATA',
  SET_COMMENTS: 'SET_COMMENTS',
  SET_ERROR: 'SET_ERROR',
};

export const initialState = {
  posts: [],
  users: [],
  comments: {},
  loading: false,
  error: null,
};

export const appReducer = (state, action) => {
  switch (action.type) {
    case ACTION_TYPES.SET_LOADING:
      return { ...state, loading: action.payload, error: null };
    case ACTION_TYPES.SET_DATA:
      return { ...state, posts: action.payload.posts, users: action.payload.users, loading: false };
    case ACTION_TYPES.SET_COMMENTS:
      return {
        ...state,
        comments: { ...state.comments, [action.payload.postId]: action.payload.comments },
        loading: false,
      };
    case ACTION_TYPES.SET_ERROR:
      return { ...state, error: action.payload, loading: false };
    default:
      return state;
  }
};

