import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { within, waitFor } from '@storybook/testing-library';
import { expect } from '@storybook/jest';
import { action } from '@storybook/addon-actions';
import ExpandableCard, { ExpandableCardProps } from './ExpandableCard';

export default {
  title: 'Components/ExpandableCard',
  component: ExpandableCard,
  argTypes: {
    summary: { control: 'text' },
    children: { control: 'text' },
    onToggle: { action: 'onToggle (expanded?)' },
  },
} as Meta<ExpandableCardProps>;

const Template: StoryFn<ExpandableCardProps> = (args) => (
  <ExpandableCard {...args} />
);

export const Default = Template.bind({});
Default.args = {
  summary: 'Click to Expand',
  children: 'This is the expanded content.',
  onToggle: action('onToggle'),
};

export const WithInteractionTest = Template.bind({});
WithInteractionTest.args = Default.args;
WithInteractionTest.play = async ({ canvasElement }) => {
  const canvas = within(canvasElement);

  const button = await waitFor(() => {
    expect(canvas.getByText('This is the expanded content.')).toBeInTheDocument();
  });
  
  await waitFor(() => {
    canvas.getByText('This is the expanded content.');
  });

  // ✅ Assert separately
  expect(canvas.getByText('This is the expanded content.')).toBeInTheDocument();
};

