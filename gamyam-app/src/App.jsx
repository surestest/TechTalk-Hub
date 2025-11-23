// src/App.jsx
import React, { useReducer, useEffect, useState, useMemo, useCallback } from 'react';
import { fetchAPI } from './api';
import { appReducer, initialState, ACTION_TYPES } from './reducer';
import { mapPostsWithUsers } from './utils';
import PostsListScreen from './components/PostsListScreen';
import './App.css';

const App = () => {
  const [state, dispatch] = useReducer(appReducer, initialState);
  const [currentScreen, setCurrentScreen] = useState('posts');
  const [selectedId, setSelectedId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [processedText, setProcessedText] = useState('');
  const [isAuthReady] = useState(true);

  
  // Fetch initial data
  useEffect(() => {
    if (!isAuthReady) return;
    const fetchInitialData = async () => {
      dispatch({ type: ACTION_TYPES.SET_LOADING, payload: true });
      try {
        const [postsData, usersData] = await Promise.all([
          fetchAPI('/posts', dispatch),
          fetchAPI('/users', dispatch),
        ]);
        dispatch({ type: ACTION_TYPES.SET_DATA, payload: { posts: postsData, users: usersData } });
      } catch (e) {
        console.error(e);
      }
    };
    fetchInitialData();
  }, [isAuthReady]);

  // Navigation
  const goToPostsList = useCallback(() => { setCurrentScreen('posts'); setSelectedId(null); }, []);
  const goToPost = useCallback((postId) => { setSelectedId(postId); setCurrentScreen('post'); }, []);
  const goToUser = useCallback((userId) => { setSelectedId(userId); setCurrentScreen('user'); }, []);

  // Derived data
  const allPostsWithUsers = useMemo(() => mapPostsWithUsers(state.posts, state.users), [state.posts, state.users]);

  // Character-by-character search
  useEffect(() => {
    setProcessedText('');
    const addChar = (i = 0) => {
      if (i >= searchTerm.length) return;
      setProcessedText(prev => prev + searchTerm[i]);
      setTimeout(() => addChar(i + 1), 150);
    };
    addChar();
  }, [searchTerm]);

  const filteredPosts = useMemo(() => {
    if (!processedText) return allPostsWithUsers;
    const s = processedText.toLowerCase();
    return allPostsWithUsers.filter(
      post => post.title.toLowerCase().includes(s) || post.username.toLowerCase().includes(s)
    );
  }, [allPostsWithUsers, processedText]);

  // Screen selection
  let ScreenComponent;
  switch (currentScreen) {
    case 'post': ScreenComponent = () => <div>IndividualPostScreen Placeholder</div>; break;
    case 'user': ScreenComponent = () => <div>IndividualUserScreen Placeholder</div>; break;
    default:
      ScreenComponent = () => (
        <PostsListScreen
          state={state}
          filteredPosts={filteredPosts}
          searchTerm={searchTerm}
          processedText={processedText}
          setSearchTerm={setSearchTerm}
          goToPost={goToPost}
          goToUser={goToUser}
        />
      );
  }

  return <div className="App font-sans"><ScreenComponent /></div>;
};

export default App;

