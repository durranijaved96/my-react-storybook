import React from 'react';
import { Meta, Story } from '@storybook/react';
import Notification from './Notification';

export default {
  title: 'Components/Notification',
  component: Notification,
  argTypes: {
    type: {
      control: { type: 'radio' },
      options: ['success', 'error'],
    },
    message: { control: 'text' },
  },
} as Meta;

const Template: Story<{ type: 'success' | 'error'; message: string }> = (args) => (
  <Notification {...args} />
);

export const Success = Template.bind({});
Success.args = {
  type: 'success',
  message: 'Operation successful!',
};

export const ErrorNotification = Template.bind({});
ErrorNotification.args = {
  type: 'error',
  message: 'Something went wrong!',
};

