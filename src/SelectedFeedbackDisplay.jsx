import React from 'react';

const SelectedFeedbackDisplay = ({ selectedEmoji }) => {
  if (!selectedEmoji) {
    return <p style={{ textAlign: 'center', margin: '1rem' }}>Select an emoji to see your feedback!</p>;
  }
  return (
    <div className="selected-feedback" style={{ textAlign: 'center', margin: '1rem' }}>
      <h2>Your Feedback: {selectedEmoji.emoji} - "{selectedEmoji.message}"</h2>
    </div>
  );
};

export default SelectedFeedbackDisplay;