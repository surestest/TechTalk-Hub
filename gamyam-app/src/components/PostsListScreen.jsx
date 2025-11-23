// src/components/PostsListScreen.jsx
import React from 'react';
import PostItem from './PostItem';
import SearchBox from './SearchBox';
import { Loader2 } from 'lucide-react';

const PostsListScreen = ({ state, filteredPosts, searchTerm, processedText, setSearchTerm, goToPost, goToUser }) => (
  <div className="main-container">
    <div className="header-sticky">
      <div className="max-width-6xl margin-auto padding-all-md">
        <h1 className="list-title">TechTalk Hub</h1>
        <SearchBox value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
      </div>
    </div>

    <div className="max-width-6xl margin-auto padding-all-lg">
      {state.loading && state.posts.length === 0 ? (
        <div className="loading-full-screen">
          <Loader2 size={40} className="loader-spin icon-indigo-500" />
          <p className="loading-text">Fetching forum data...</p>
        </div>
      ) : state.error ? (
        <div className="error-message">
          <p className="font-semibold margin-bottom-none">Error: {state.error}</p>
        </div>
      ) : (
        <div className="posts-grid">
          {filteredPosts.length > 0 ? (
            filteredPosts.map(post => (
              <PostItem key={post.id} post={post} goToPost={goToPost} goToUser={goToUser} />
            ))
          ) : (
            <div className="col-span-full">
              <div className="no-results-box">
                <p className="no-results-text">
                  {searchTerm ? `No posts found matching "${processedText}".` : 'No posts to display.'}
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  </div>
);


export default PostsListScreen;
