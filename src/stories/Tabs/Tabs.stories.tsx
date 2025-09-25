import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { Tabs, TabsProps } from './Tabs';

export default {
  title: 'Components/Tabs',
  component: Tabs,
  argTypes: {
    labels: { control: 'array' },
    onTabChange: { action: 'Tab changed' },
  },
} as Meta<TabsProps>;

const Template: StoryFn<TabsProps> = (args) => <Tabs {...args} />;

export const Default = Template.bind({});
Default.args = {
  labels: ['Overview', 'Details', 'History'],
};
