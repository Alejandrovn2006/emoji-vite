import React from 'react';
import FeedbackItem from './FeedbackItem';

const FeedbackList = ({ emojis, onSelect, selectedEmoji }) => {
  return (
    <div className="feedback-list" style={{ display: 'flex', justifyContent: 'center', margin: '1rem 0' }}>
      {emojis.map((emoji) => (
        <FeedbackItem
          key={emoji.emoji}
          emoji={emoji}
          onSelect={onSelect}
          isSelected={selectedEmoji && selectedEmoji.emoji === emoji.emoji}
        />
      ))}
    </div>
  );
};

export default FeedbackList;