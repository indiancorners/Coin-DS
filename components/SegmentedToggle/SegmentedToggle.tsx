import React, { useState } from 'react';
import './SegmentedToggle.css';

interface Option {
  id: string;
  label: string;
}

interface SegmentedToggleProps {
  options: [Option, Option]; // Exactly two options according to guidelines
  selectedId?: string;
  defaultSelectedId?: string;
  onSelect?: (id: string) => void;
  size?: 'md' | 'sm';
  disabled?: boolean;
}

export const SegmentedToggle: React.FC<SegmentedToggleProps> = ({
  options,
  selectedId,
  defaultSelectedId,
  onSelect,
  size = 'md',
  disabled = false,
}) => {
  const [internalState, setInternalState] = useState(defaultSelectedId || options[0].id);
  const isControlled = typeof selectedId !== 'undefined';
  const currentSelected = isControlled ? selectedId : internalState;

  const handleSelect = (id: string) => {
    if (disabled || id === currentSelected) return;
    if (!isControlled) {
      setInternalState(id);
    }
    if (onSelect) {
      onSelect(id);
    }
  };

  const isFirstSelected = currentSelected === options[0].id;

  return (
    <div
      className={`coin-segmented-container coin-segmented--${size} ${disabled ? 'coin-segmented--disabled' : ''}`}
      role="tablist"
      aria-orientation="horizontal"
    >
      {/* Sliding indicator bg */}
      <div 
        className="coin-segmented-indicator" 
        style={{
          transform: isFirstSelected ? 'translateX(0%)' : 'translateX(100%)'
        }}
      />
      
      {options.map((option, index) => {
        const isSelected = currentSelected === option.id;
        return (
          <button
            key={option.id}
            type="button"
            className={`coin-segmented-button ${isSelected ? 'coin-segmented-button--active' : ''}`}
            role="tab"
            aria-selected={isSelected}
            onClick={() => handleSelect(option.id)}
            disabled={disabled}
            id={`coin-tab-${option.id}`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
};
