import React from 'react';
import styled from 'styled-components';

const StyledChip = styled.div<{
  color: string;
  variant: 'filled' | 'outlined';
}>`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 12px;
  font-size: 0.875rem;
  font-weight: 500;
  border-radius: 16px;
  background-color: ${({ color, variant }) =>
    variant === 'filled' ? color : 'transparent'};
  color: ${({ variant, color }) =>
    variant === 'filled' ? '#fff' : color};
  border: ${({ variant, color }) =>
    variant === 'outlined' ? `1px solid ${color}` : 'none'};
  cursor: default;
`;

const DeleteButton = styled.span`
  font-size: 0.8rem;
  cursor: pointer;
  padding-left: 4px;
  color: inherit;

  &:hover {
    opacity: 0.75;
  }
`;

export interface ChipProps {
  label: string;
  color?: string;
  variant?: 'filled' | 'outlined';
  onDelete?: () => void;
}

const Chip: React.FC<ChipProps> = ({
  label,
  color = '#1976d2',
  variant = 'filled',
  onDelete,
}) => (
  <StyledChip color={color} variant={variant}>
    {label}
    {onDelete && <DeleteButton onClick={onDelete}>×</DeleteButton>}
  </StyledChip>
);

export default Chip;
