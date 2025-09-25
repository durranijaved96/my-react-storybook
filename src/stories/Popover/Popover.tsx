// components/Popover.tsx
import React, { useState } from 'react';
import styled from 'styled-components';

const Trigger = styled.button`
  padding: 8px 12px;
`;

const PopoverBox = styled.div`
  position: absolute;
  top: 2rem;
  left: 0;
  background: white;
  border: 1px solid #ccc;
  padding: 0.75rem;
  box-shadow: 0px 4px 6px rgba(0,0,0,0.1);
`;

const Popover = ({ content }: { content: React.ReactNode }) => {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ position: 'relative' }}>
      <Trigger onClick={() => setOpen(!open)}>Toggle Popover</Trigger>
      {open && <PopoverBox>{content}</PopoverBox>}
    </div>
  );
};

export default Popover;
