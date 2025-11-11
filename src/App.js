import React, { useState } from 'react';
import './App.css';

const ChineseRoomSimulation = () => {
  const [gameState, setGameState] = useState('intro');
  const [currentMessage, setCurrentMessage] = useState(null);
  const [selectedRules, setSelectedRules] = useState([]);
  const [response, setResponse] = useState('');
  const [showMeaning, setShowMeaning] = useState(false);
  const [score, setScore] = useState(0);
  const [totalAttempts, setTotalAttempts] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [difficulty, setDifficulty] = useState('easy');

  // Klingon vocabulary and rules
  const rules = [
    {
      id: 1,
      text: 'If message contains "nuqneH", respond with "nuqneH"',
      pattern: ['nuqneH'],
      response: 'nuqneH',
      difficulty: 'easy'
    },
    {
      id: 2,
      text: 'If message contains "tlhIngan", respond with "HIja\', tlhIngan maH"',
      pattern: ['tlhIngan'],
      response: 'HIja\', tlhIngan maH',
      difficulty: 'easy'
    },
    {
      id: 3,
      text: 'If message contains "qaleghpu\'", respond with "qaleghpu\'"',
      pattern: ['qaleghpu\''],
      response: 'qaleghpu\'',
      difficulty: 'easy'
    },
    {
      id: 4,
      text: 'If message contains "Qapla\'", respond with "Qapla\'"',
      pattern: ['Qapla\''],
      response: 'Qapla\'',
      difficulty: 'easy'
    },
    {
      id: 5,
      text: 'If message contains "bIjatlh" AND "tlhIngan", respond with "HIja\'"',
      pattern: ['bIjatlh', 'tlhIngan'],
      response: 'HIja\'',
      difficulty: 'medium'
    },
    {
      id: 6,
      text: 'If message contains "pongwIj", respond with "pongwIj [your name]"',
      pattern: ['pongwIj'],
      response: 'pongwIj Claude',
      difficulty: 'medium'
    },
    {
      id: 7,
      text: 'If message contains "yIn" AND "nI\'", respond with "Qapla\'"',
      pattern: ['yIn', 'nI\''],
      response: 'Qapla\'',
      difficulty: 'hard'
    }
  ];

  const messages = [
    { klingon: 'nuqneH', english: 'Hello', correctRule: 1 },
    { klingon: 'tlhIngan maH', english: 'We are Klingon', correctRule: 2 },
    { klingon: 'qaleghpu\'', english: 'I see you', correctRule: 3 },
    { klingon: 'bIjatlh tlhIngan?', english: 'Do you speak Klingon?', correctRule: 5 },
    { klingon: 'pongwIj nuq?', english: 'What is my name?', correctRule: 6 },
    { klingon: 'yIn nI\' yIHagh', english: 'Live long and prosper', correctRule: 7 },
    { klingon: 'Qapla\'', english: 'Success!', correctRule: 4 }
  ];

  const getAvailableRules = () => {
    return rules.filter(rule => {
      if (difficulty === 'easy') return rule.difficulty === 'easy';
      if (difficulty === 'medium') return rule.difficulty === 'easy' || rule.difficulty === 'medium';
      return true;
    });
  };

  const getAvailableMessages = () => {
    const availableRules = getAvailableRules();
    return messages.filter(msg => 
      availableRules.some(rule => rule.id === msg.correctRule)
    );
  };

  const startGame = () => {
    setGameState('playing');
    setScore(0);
    setTotalAttempts(0);
    generateNewMessage();
  };

  const generateNewMessage = () => {
    const available = getAvailableMessages();
    const randomMessage = available[Math.floor(Math.random() * available.length)];
    setCurrentMessage(randomMessage);
    setSelectedRules([]);
    setResponse('');
    setFeedback(null);
  };

  const toggleRule = (ruleId) => {
    setSelectedRules(prev => {
      if (prev.includes(ruleId)) {
        return prev.filter(id => id !== ruleId);
      } else {
        return [...prev, ruleId];
      }
    });
  };

  const applyRules = () => {
    if (selectedRules.length === 0) {
      setFeedback({ type: 'error', message: 'Select at least one rule to apply!' });
      return;
    }

    const activeRules = rules.filter(r => selectedRules.includes(r.id));
    let generatedResponse = '';

    for (const rule of activeRules) {
      const matchesAll = rule.pattern.every(word => 
        currentMessage.klingon.includes(word)
      );
      if (matchesAll) {
        generatedResponse = rule.response;
        break;
      }
    }

    setResponse(generatedResponse);

    const correctRule = rules.find(r => r.id === currentMessage.correctRule);
    const isCorrect = selectedRules.includes(currentMessage.correctRule) && 
                      generatedResponse === correctRule.response;

    setTotalAttempts(prev => prev + 1);
    
    if (isCorrect) {
      setScore(prev => prev + 1);
      setFeedback({ 
        type: 'success', 
        message: 'Correct! The person outside is satisfied with your response.' 
      });
    } else {
      setFeedback({ 
        type: 'error', 
        message: 'Incorrect. The person outside is confused. Try a different rule.' 
      });
    }
  };

  const nextMessage = () => {
    generateNewMessage();
    setShowMeaning(false);
  };

  if (gameState === 'intro') {
    return (
      <div className="app-container">
        <div className="card intro-card">
          <div className="card-header">
            <h1>The Chinese Room Experiment</h1>
          </div>
          <div className="card-content">
            <p className="intro-text">
              You are sitting in a room. You don't understand Klingon at all. But you have a rulebook 
              that tells you how to respond to Klingon messages.
            </p>
            
            <div className="info-box">
              <p className="info-title">Your Task:</p>
              <p>
                When a message in Klingon arrives, follow the rules to write a response. 
                People outside think you understand Klingon... but do you really?
              </p>
            </div>

            <div className="difficulty-section">
              <p className="difficulty-label">Select Difficulty:</p>
              <div className="button-group">
                <button 
                  onClick={() => setDifficulty('easy')}
                  className={`btn ${difficulty === 'easy' ? 'btn-green active' : 'btn-gray'}`}
                >
                  Easy (4 rules)
                </button>
                <button 
                  onClick={() => setDifficulty('medium')}
                  className={`btn ${difficulty === 'medium' ? 'btn-yellow active' : 'btn-gray'}`}
                >
                  Medium (6 rules)
                </button>
                <button 
                  onClick={() => setDifficulty('hard')}
                  className={`btn ${difficulty === 'hard' ? 'btn-red active' : 'btn-gray'}`}
                >
                  Hard (7 rules)
                </button>
              </div>
            </div>

            <button 
              onClick={startGame}
              className="btn btn-primary btn-large"
            >
              Enter the Room
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <div className="header-stats">
        <div className="stat-box">
          <span className="stat-label">Score: </span>
          <span className="stat-value">{score}/{totalAttempts}</span>
        </div>
        <div className="stat-box">
          <span className="stat-label">Difficulty: </span>
          <span className="stat-value-blue">{difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}</span>
        </div>
        <button onClick={() => setGameState('intro')} className="btn btn-outline">
          ↻ Restart
        </button>
      </div>

      <div className="game-grid">
        <div className="game-column">
          <div className="card message-card">
            <div className="card-header">
              <h2>📬 Message Received</h2>
            </div>
            <div className="card-content">
              {currentMessage && (
                <div>
                  <div className="message-display">
                    <p className="klingon-text">{currentMessage.klingon}</p>
                  </div>
                  
                  <button
                    onClick={() => setShowMeaning(!showMeaning)}
                    className="btn btn-outline btn-full"
                  >
                    👁 {showMeaning ? 'Hide' : 'Show'} English Translation
                  </button>
                  
                  {showMeaning && (
                    <div className="translation-box">
                      <p className="translation-text">
                        English: <strong>{currentMessage.english}</strong>
                      </p>
                      <p className="translation-note">
                        (But remember - you're in the room. You don't know this!)
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="card response-card">
            <div className="card-header response-header">
              <h2>📤 Your Response</h2>
            </div>
            <div className="card-content">
              <div className="response-display">
                {response ? (
                  <p className="response-text">{response}</p>
                ) : (
                  <p className="response-placeholder">
                    Select rules to generate a response...
                  </p>
                )}
              </div>

              <div className="action-section">
                <button
                  onClick={applyRules}
                  disabled={selectedRules.length === 0 || feedback !== null}
                  className="btn btn-success btn-full btn-large"
                >
                  Apply Selected Rules
                </button>

                {feedback && (
                  <div className={`feedback-box ${feedback.type}`}>
                    <span className="feedback-icon">
                      {feedback.type === 'success' ? '✓' : '✗'}
                    </span>
                    <p>{feedback.message}</p>
                  </div>
                )}

                {feedback && (
                  <button
                    onClick={nextMessage}
                    className="btn btn-primary btn-full"
                  >
                    Next Message →
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="game-column">
          <div className="card rulebook-card">
            <div className="card-header rulebook-header">
              <h2>📚 Your Rule Book</h2>
              <p className="card-subtitle">Select which rules to apply</p>
            </div>
            <div className="card-content">
              <div className="rules-list">
                {getAvailableRules().map((rule) => (
                  <div
                    key={rule.id}
                    onClick={() => toggleRule(rule.id)}
                    className={`rule-card ${selectedRules.includes(rule.id) ? 'selected' : ''}`}
                  >
                    <div className="rule-checkbox">
                      {selectedRules.includes(rule.id) && <span>✓</span>}
                    </div>
                    <div className="rule-content">
                      <p className="rule-number">Rule {rule.id}</p>
                      <p className="rule-text">{rule.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="card reflection-card">
            <div className="card-header reflection-header">
              <h2>🤔 Think About It</h2>
            </div>
            <div className="card-content">
              <ul className="reflection-list">
                <li>Do you understand what the Klingon messages mean?</li>
                <li>Can you answer correctly without understanding?</li>
                <li>Does following rules = understanding?</li>
                <li>Could a computer do what you're doing?</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChineseRoomSimulation;