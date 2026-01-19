import { useState } from 'react';
import FeedbackList from './FeedbackList';
import SelectedFeedbackDisplay from './SelectedFeedbackDisplay';
import './App.css';

const emojis = [
  { emoji: '😊', message: 'Happy' },
  { emoji: '😐', message: 'Neutral' },
  { emoji: '😢', message: 'Sad' },
  { emoji: '🤔', message: 'Thinking' }
];

function App() {
  const [selectedEmoji, setSelectedEmoji] = useState(null);

  const handleSelect = (emoji) => {
    setSelectedEmoji(emoji);
  };

  const handleReset = () => {
    setSelectedEmoji(null);
  };

  return (
    <div className="app" style={{ textAlign: 'center', padding: '2rem' }}>
      <h1>How was your experience?</h1>
      <FeedbackList emojis={emojis} onSelect={handleSelect} selectedEmoji={selectedEmoji} />
      <SelectedFeedbackDisplay selectedEmoji={selectedEmoji} />
      <button onClick={handleReset} style={{ marginTop: '1rem', padding: '0.5rem 1rem' }}>
        Reset Feedback
      </button>
    </div>
  );
}

export default App;
