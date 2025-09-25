import React, { useState } from 'react';

export interface TabsProps {
  labels: string[];
  onTabChange?: (index: number) => void;
}

export const Tabs: React.FC<TabsProps> = ({ labels, onTabChange }) => {
  const [active, setActive] = useState(0);

  return (
    <div>
      {labels.map((label, index) => (
        <button
          key={label}
          onClick={() => {
            setActive(index);
            onTabChange?.(index);
          }}
          style={{
            fontWeight: active === index ? 'bold' : 'normal',
            marginRight: '1rem',
          }}
        >
          {label}
        </button>
      ))}
    </div>
  );
};
