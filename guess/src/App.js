import React, { useState, useEffect } from 'react';

const NumberGuessingGame = () => {
  const [randomNumber, setRandomNumber] = useState(0);
  const [guess, setGuess] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [feedbackType, setFeedbackType] = useState('');
  const [gameActive, setGameActive] = useState(true);

  // Initialize game on component mount
  useEffect(() => {
    initGame();
  }, []);

  const initGame = () => {
    setRandomNumber(Math.floor(Math.random() * 100) + 1);
    setGuess('');
    setAttempts(0);
    setFeedback('');
    setFeedbackType('');
    setGameActive(true);
  };

  const handleGuess = () => {
    if (!gameActive) return;

    const guessNum = parseInt(guess);

    if (isNaN(guessNum) || guessNum < 1 || guessNum > 100) {
      setFeedback('Please enter a valid number between 1 and 100!');
      setFeedbackType('');
      return;
    }

    const newAttempts = attempts + 1;
    setAttempts(newAttempts);

    if (guessNum === randomNumber) {
      setFeedback('🎉 Congratulations! You guessed it!');
      setFeedbackType('correct');
      setGameActive(false);
    } else if (guessNum > randomNumber) {
      setFeedback('📉 Too high! Try a lower number.');
      setFeedbackType('high');
    } else {
      setFeedback('📈 Too low! Try a higher number.');
      setFeedbackType('low');
    }

    setGuess('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleGuess();
    }
  };

  return (
    <>
      <style>{`
        /* styles.css */
        .game-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        .game-card {
          background: white;
          border-radius: 30px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          padding: 40px;
          max-width: 500px;
          width: 100%;
          text-align: center;
        }

        .game-title {
          font-size: 2.5em;
          font-weight: bold;
          color: #667eea;
          margin-bottom: 10px;
        }

        .game-instructions {
          color: #666;
          font-size: 1.1em;
          margin-bottom: 30px;
        }

        .input-container {
          display: flex;
          gap: 10px;
          margin-bottom: 20px;
        }

        .guess-input {
          flex: 1;
          padding: 15px;
          font-size: 1.2em;
          border: 2px solid #ddd;
          border-radius: 10px;
          outline: none;
          transition: border-color 0.3s;
        }

        .guess-input:focus {
          border-color: #667eea;
        }

        .guess-input:disabled {
          background-color: #f5f5f5;
          cursor: not-allowed;
        }

        .btn {
          padding: 15px 30px;
          font-size: 1.1em;
          font-weight: bold;
          border: none;
          border-radius: 10px;
          cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
        }

        .btn:hover:not(:disabled) {
          transform: translateY(-2px);
        }

        .btn:active:not(:disabled) {
          transform: translateY(0);
        }

        .btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .btn-primary {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
        }

        .btn-primary:hover:not(:disabled) {
          box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
        }

        .btn-success {
          background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
          color: white;
          margin-top: 20px;
        }

        .btn-success:hover:not(:disabled) {
          box-shadow: 0 5px 15px rgba(67, 233, 123, 0.4);
        }

        .feedback {
          min-height: 60px;
          padding: 15px;
          border-radius: 10px;
          font-size: 1.2em;
          font-weight: bold;
          margin-bottom: 15px;
          transition: all 0.3s;
        }

        .feedback.high {
          background: #ffe5e5;
          color: #d32f2f;
        }

        .feedback.low {
          background: #e3f2fd;
          color: #1976d2;
        }

        .feedback.correct {
          background: #e8f5e9;
          color: #388e3c;
        }

        .feedback.neutral {
          background: #f5f5f5;
          color: #666;
        }

        .attempts-display {
          color: #666;
          font-size: 1.1em;
          margin-bottom: 20px;
        }

        /* Remove spinner from number input */
        input[type='number']::-webkit-inner-spin-button,
        input[type='number']::-webkit-outer-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }

        input[type='number'] {
          -moz-appearance: textfield;
        }
      `}</style>

      <div className="game-container">
        <div className="game-card">
          <h1 className="game-title">🎲 Number Guessing Game</h1>
          <p className="game-instructions">
            I'm thinking of a number between 1 and 100. Can you guess it?
          </p>

          <div className="input-container">
            <input
              type="number"
              value={guess}
              onChange={(e) => setGuess(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Enter your guess"
              min="1"
              max="100"
              disabled={!gameActive}
              className="guess-input"
            />
            <button
              onClick={handleGuess}
              disabled={!gameActive}
              className="btn btn-primary"
            >
              Submit
            </button>
          </div>

          {feedback && (
            <div className={`feedback ${feedbackType || 'neutral'}`}>
              {feedback}
            </div>
          )}

          {attempts > 0 && (
            <div className="attempts-display">
              {gameActive ? (
                <>Attempts: {attempts}</>
              ) : (
                <>You won in {attempts} attempt{attempts === 1 ? '' : 's'}!</>
              )}
            </div>
          )}

          {!gameActive && (
            <button onClick={initGame} className="btn btn-success">
              Play Again
            </button>
          )}
        </div>
      </div>
    </>
  );
};

export default NumberGuessingGame;