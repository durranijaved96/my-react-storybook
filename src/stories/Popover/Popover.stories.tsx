import React from 'react';
import { Meta, Story } from '@storybook/react';
import Popover from './Popover';

export default {
  title: 'Components/Popover',
  component: Popover,
  argTypes: {
    content: {
      control: 'text',
      description: 'Content to show inside the popover',
    },
  },
} as Meta;

const Template: Story<{ content: string }> = (args) => (
  <Popover content={<div>{args.content}</div>} />
);

export const Default = Template.bind({});
Default.args = {
  content: 'This is a popover!',
};
