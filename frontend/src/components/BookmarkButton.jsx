import React, { useState, useEffect } from 'react';

const BookmarkButton = ({ ideaId }) => {
  const [isBookmarked, setIsBookmarked] = useState(false);

  useEffect(() => {
    try {
      const bookmarks = JSON.parse(localStorage.getItem('campus_hub_bookmarks') || '[]');
      setIsBookmarked(bookmarks.includes(ideaId));
    } catch (e) {
      setIsBookmarked(false);
    }
  }, [ideaId]);

  const toggleBookmark = (e) => {
    e.stopPropagation();
    try {
      let bookmarks = JSON.parse(localStorage.getItem('campus_hub_bookmarks') || '[]');
      if (bookmarks.includes(ideaId)) {
        bookmarks = bookmarks.filter((id) => id !== ideaId);
        setIsBookmarked(false);
      } else {
        bookmarks.push(ideaId);
        setIsBookmarked(true);
      }
      localStorage.setItem('campus_hub_bookmarks', JSON.stringify(bookmarks));
    } catch (e) {
      console.error('Error toggling bookmark:', e);
    }
  };

  return (
    <button
      onClick={toggleBookmark}
      title={isBookmarked ? 'Remove Bookmark' : 'Bookmark Idea'}
      className={`p-1.5 rounded-lg transition-colors ${
        isBookmarked
          ? 'text-amber-500 hover:bg-amber-50'
          : 'text-slate-400 hover:text-amber-500 hover:bg-slate-100'
      }`}
    >
      <svg className="w-5 h-5" fill={isBookmarked ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
      </svg>
    </button>
  );
};

export default BookmarkButton;
