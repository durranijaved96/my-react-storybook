import React from 'react';

export interface BreadcrumbsProps {
  items: string[];
  onNavigate?: (index: number) => void;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, onNavigate }) => (
  <nav aria-label="breadcrumbs">
    {items.map((item, index) => (
      <span
        key={item}
        onClick={() => onNavigate?.(index)}
        style={{ cursor: 'pointer', marginRight: 8 }}
      >
        {item} {index < items.length - 1 && '› '}
      </span>
    ))}
  </nav>
);
