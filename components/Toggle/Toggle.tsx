import React, { useState } from 'react';
import './Toggle.css';

interface ToggleProps {
  /** The current state of the toggle. If provided, the toggle acts as a controlled component. */
  isOn?: boolean;
  /** The default state if uncontrolled. */
  defaultIsOn?: boolean;
  /** Callback fired when the toggle state changes. */
  onToggle?: (state: boolean) => void;
  /** The size of the toggle. Defaults to 'md'. */
  size?: 'md' | 'sm';
  /** Whether the toggle is disabled. */
  disabled?: boolean;
}

export const Toggle: React.FC<ToggleProps> = ({ 
  isOn, 
  defaultIsOn = false, 
  onToggle, 
  size = 'md', 
  disabled = false 
}) => {
  const [internalState, setInternalState] = useState(defaultIsOn);
  const isControlled = typeof isOn !== 'undefined';
  const currentState = isControlled ? isOn : internalState;

  const handleToggle = () => {
    if (disabled) return;
    const newState = !currentState;
    if (!isControlled) {
      setInternalState(newState);
    }
    if (onToggle) {
      onToggle(newState);
    }
  };

  return (
    <button
      type="button"
      className={`coin-toggle coin-toggle--${size} ${currentState ? 'coin-toggle--on' : 'coin-toggle--off'}`}
      onClick={handleToggle}
      disabled={disabled}
      aria-pressed={currentState}
      role="switch"
    >
      <span className="coin-toggle-thumb" />
    </button>
  );
};
