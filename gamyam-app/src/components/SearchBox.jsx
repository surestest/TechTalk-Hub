// src/components/SearchBox.jsx
import React from 'react';
import { Search } from 'lucide-react';

const SearchBox = ({ value, onChange }) => (
  <div className="search-box-container">
    <Search size={20} className="icon-gray-400 flex-shrink-0" style={{ pointerEvents: 'none' }} />
    <input
      type="text"
      className="search-input"
      placeholder="Search posts by title or username..."
      value={value}
      onChange={onChange}
    />
  </div>
);


export default SearchBox;
