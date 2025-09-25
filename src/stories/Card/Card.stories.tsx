import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { action } from '@storybook/addon-actions';
import { within, userEvent } from '@storybook/testing-library';
import { expect } from '@storybook/jest';
import Card, { CardProps } from './Card';

export default {
  title: 'Components/Card',
  component: Card,
  argTypes: {
    layout: {
      control: 'radio',
      options: ['vertical', 'horizontal'],
    },
    width: { control: 'text' },
    height: { control: 'text' },
    hovered: { control: 'boolean' },
    children: { control: 'text' },
    onClick: { action: 'card clicked' },
  },
} as Meta<CardProps>;

const Template: StoryFn<CardProps> = (args) => <Card {...args} />;

export const Default = Template.bind({});
Default.args = {
  children: 'This is a basic vertical card',
  layout: 'vertical',
  hovered: false,
  width: '250px',
  height: 'auto',
  onClick: action('Card clicked'),
};

export const Horizontal = Template.bind({});
Horizontal.args = {
  ...Default.args,
  layout: 'horizontal',
  children: 'This is a horizontal card',
};

export const WithHoverEffect = Template.bind({});
WithHoverEffect.args = {
  ...Default.args,
  hovered: true,
  children: 'Hover over this card!',
};

export const ClickableCard = Template.bind({});
ClickableCard.args = {
  ...Default.args,
  hovered: true,
  children: 'Click me!',
};

ClickableCard.play = async ({ canvasElement }) => {
  const canvas = within(canvasElement);
  const card = await canvas.getByText('Click me!');
  await userEvent.click(card);
  expect(card).toBeInTheDocument(); 
};

export const CustomSize = Template.bind({});
CustomSize.args = {
  ...Default.args,
  children: 'Custom width and height',
  width: '400px',
  height: '150px',
};
