// src/components/PostItem.jsx
import React from 'react';
import { User } from 'lucide-react';

const PostItem = ({ post, goToPost, goToUser }) => (
  <div className="post-item-card">
    <div>
      <button className="post-item-button" onClick={() => goToPost(post.id)}>
        <h3 className="post-item-title">{post.title}</h3>
        <p className="post-item-body">{post.body}</p>
      </button>
    </div>
    <div className="post-item-footer">
      <User size={16} className="icon-indigo-500 flex-shrink-0" />
      <button onClick={() => goToUser(post.userId)} className="user-link margin-left-xs">
        @{post.username}
      </button>
    </div>
  </div>
);


export default PostItem;
