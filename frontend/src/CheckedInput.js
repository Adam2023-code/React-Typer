import React, { useRef, useEffect, useState } from 'react';

const eventTargetValue = e => e.target.value;
const handleTypingEventWith = fn => e => fn(eventTargetValue(e));

const CheckedInput = ({ expectedWord, onInputChange, onWordMatch, onMistake, onCorrectKey, disabled, countdown, onCorrectWord }) => {
  const userInput = useRef(null);
  const [capsLockOn, setCapsLockOn] = useState(false);

  useEffect(() => {
    userInput.current.focus();
  }, [userInput]);

  const handleTypingEvent = handleTypingEventWith((typedWord) => {
    if (typedWord === expectedWord.text) {
      onCorrectWord();
      userInput.current.value = '';
      onWordMatch();
    } else if (!expectedWord.text.startsWith(typedWord)) {
      onMistake();
    } else {
      if (onCorrectKey) {
        onCorrectKey();
      }
    }

    onInputChange(userInput.current.value);
  });
  
  const handleKeyCheck = (e) => {
      if (e.getModifierState) {
        setCapsLockOn(e.getModifierState('CapsLock'));
      }
    }

  return (
    <>
    <div style={{ display: 'flex', flexDirection: 'row', alignItems:'center', gap: '8px', width: '100%'}}>
      {capsLockOn && (
        <div
          role="status"
          aria-live="polite"
          style={{
            display: 'inline-block',
            marginBottom: '8px',
            padding: '4px 10px',
            backgroundColor: '#dbeafe',
            color: '#1e3a8a',
            border: '1px solid #1d4ed8',
            borderRadius: '6px',
            fontSize: '0.875rem',
            fontWeight: '600'
          }}
        >
          Caps Lock is ON
        </div>
      )}

      <input ref={userInput} defaultValue=""
      aria-label="Typing input area for the race"
      onChange={handleTypingEvent} 
      onKeyDown={handleKeyCheck}
      onKeyUp={handleKeyCheck}
      onBlur={() => setCapsLockOn(false)}
      disabled = {disabled}
      placeholder={disabled ? `Starting in ${countdown}...` : "Type here..."}
      
      />
    </div>
    </>
  );
};

export default CheckedInput;
