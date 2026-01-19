import React from 'react';

const FeedbackItem = ({ emoji, onSelect, isSelected }) => {
  return (
    <button
      onClick={() => onSelect(emoji)}
      className={`feedback-item ${isSelected ? 'selected' : ''}`}
      style={{
        fontSize: '2rem',
        margin: '0.5rem',
        padding: '0.5rem',
        border: 'none',
        backgroundColor: isSelected ? '#e0f7fa' : '#f5f5f5',
        borderRadius: '8px',
        cursor: 'pointer'
      }}
    >
      {emoji.emoji}
    </button>
  );
};

export default FeedbackItem;