import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import Chip, { ChipProps } from './Chip';

export default {
  title: 'Components/Chip',
  component: Chip,
  argTypes: {
    label: { control: 'text' },
    color: { control: 'color' },
    variant: { control: 'radio', options: ['filled', 'outlined'] },
    onDelete: { action: 'Chip deleted' },
  },
} as Meta<ChipProps>;

const Template: StoryFn<ChipProps> = (args) => <Chip {...args} />;

export const Default = Template.bind({});
Default.args = {
  label: 'Chip Label',
  variant: 'filled',
  color: '#1976d2',
};

export const Outlined = Template.bind({});
Outlined.args = {
  ...Default.args,
  variant: 'outlined',
};

export const Deletable = Template.bind({});
Deletable.args = {
  ...Default.args,
  onDelete: () => {},
};
