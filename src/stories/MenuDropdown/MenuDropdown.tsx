import React, { useState } from 'react';
import styled from 'styled-components';

const DropdownWrapper = styled.div`
  position: relative;
  display: inline-block;
`;

const ToggleButton = styled.button`
  padding: 8px 16px;
  background-color: #1976d2;
  color: white;
  font-size: 14px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);

  &:hover {
    background-color: #1565c0;
  }
`;

const MenuList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 8px 0;
  position: absolute;
  top: 100%;
  left: 0;
  width: 160px;
  background: white;
  border: 1px solid #ddd;
  border-radius: 6px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  z-index: 1000;
`;

const MenuItem = styled.li`
  padding: 8px 16px;
  font-size: 14px;
  color: #333;
  cursor: pointer;

  &:hover {
    background-color: #f5f5f5;
  }
`;

export interface MenuDropdownProps {
  label: string;
  items: string[];
  onSelect?: (item: string) => void;
}

export const MenuDropdown: React.FC<MenuDropdownProps> = ({ label, items, onSelect }) => {
  const [open, setOpen] = useState(false);

  return (
    <DropdownWrapper>
      <ToggleButton onClick={() => setOpen(!open)}>{label}</ToggleButton>
      {open && (
        <MenuList>
          {items.map((item) => (
            <MenuItem key={item} onClick={() => onSelect?.(item)}>
              {item}
            </MenuItem>
          ))}
        </MenuList>
      )}
    </DropdownWrapper>
  );
};
