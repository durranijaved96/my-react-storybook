import React from 'react';
import styled, { css } from 'styled-components';

export interface CardProps {
  children?: React.ReactNode;
  layout?: 'vertical' | 'horizontal';
  width?: string;
  height?: string;
  hovered?: boolean;
  onClick?: () => void;
}

const StyledCard = styled.div<{
  layout: 'vertical' | 'horizontal';
  width?: string;
  height?: string;
  hovered?: boolean;
}>`
  display: flex;
  flex-direction: ${(props) => (props.layout === 'horizontal' ? 'row' : 'column')};
  border: 1px solid #ddd;
  padding: 1rem;
  border-radius: 8px;
  background: white;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
  width: ${(props) => props.width || 'auto'};
  height: ${(props) => props.height || 'auto'};
  cursor: ${(props) => (props.hovered ? 'pointer' : 'default')};
  transition: all 0.2s ease;

  ${(props) =>
    props.hovered &&
    css`
      &:hover {
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        transform: translateY(-2px);
      }
    `}
`;

const Card: React.FC<CardProps> = ({
  children,
  layout = 'vertical',
  width,
  height,
  hovered = false,
  onClick,
}) => {
  return (
    <StyledCard
      layout={layout}
      width={width}
      height={height}
      hovered={hovered}
      onClick={onClick}
    >
      {children}
    </StyledCard>
  );
};

export default Card;
