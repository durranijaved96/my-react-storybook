import React, { useState } from 'react';
import styled from 'styled-components';

const Card = styled.div`
  border: 1px solid #ccc;
  padding: 1rem;
  border-radius: 8px;
  margin: 1rem 0;
  background-color: #fff;
`;

const Toggle = styled.button`
  margin-top: 0.5rem;
  padding: 0.5rem 1rem;
  background-color: #eee;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;

  &:hover {
    background-color: #ddd;
  }
`;

export interface ExpandableCardProps {
  summary: string;
  onToggle?: (expanded: boolean) => void;
  children?: React.ReactNode; // ✅ Explicitly declare children
}

const ExpandableCard: React.FC<ExpandableCardProps> = ({
  summary,
  onToggle,
  children,
}) => {
  const [expanded, setExpanded] = useState(false);

  const handleToggle = () => {
    const next = !expanded;
    setExpanded(next);
    onToggle?.(next);
  };

  return (
    <Card>
      <div>{summary}</div>
      {expanded && <div style={{ marginTop: '1rem' }}>{children}</div>}
      <Toggle onClick={handleToggle} aria-label="Toggle expand">
        {expanded ? 'Collapse' : 'Expand'}
      </Toggle>
    </Card>
  );
};

export default ExpandableCard;
