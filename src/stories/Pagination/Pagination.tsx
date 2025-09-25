import React from 'react';
import styled from 'styled-components';

const PaginationWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 14px;
`;

const PageButton = styled.button`
  padding: 6px 12px;
  border: none;
  border-radius: 6px;
  background-color: #1976d2;
  color: white;
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover:not(:disabled) {
    background-color: #1565c0;
  }

  &:disabled {
    background-color: #ccc;
    cursor: not-allowed;
  }
`;

export interface PaginationProps {
  page: number;
  totalPages: number;
  onChange?: (newPage: number) => void;
}

export const Pagination: React.FC<PaginationProps> = ({ page, totalPages, onChange }) => (
  <PaginationWrapper>
    <PageButton disabled={page <= 1} onClick={() => onChange?.(page - 1)}>Prev</PageButton>
    <span>
      Page {page} of {totalPages}
    </span>
    <PageButton disabled={page >= totalPages} onClick={() => onChange?.(page + 1)}>Next</PageButton>
  </PaginationWrapper>
);
