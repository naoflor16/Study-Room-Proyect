import React from 'react';

interface PromptProps {
  message: string;
  visible: boolean;
}

export default function Prompt({ message, visible }: PromptProps) {
  if (!visible) return null;

  return (
    <div className="interaction-prompt">
      <span className="prompt-key">ENTER</span>
      <span>{message}</span>
    </div>
  );
}