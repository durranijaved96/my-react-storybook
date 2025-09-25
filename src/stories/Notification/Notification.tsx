// components/Notification.tsx
import React from 'react';
import styled from 'styled-components';

const Box = styled.div<{ type: 'success' | 'error' }>`
  padding: 1rem;
  border-radius: 4px;
  background-color: ${(props) =>
    props.type === 'success' ? '#d4edda' : '#f8d7da'};
  color: ${(props) => (props.type === 'success' ? '#155724' : '#721c24')};
`;

const Notification = ({
  type,
  message,
}: {
  type: 'success' | 'error';
  message: string;
}) => <Box type={type}>{message}</Box>;

export default Notification;
