import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { MenuDropdown, MenuDropdownProps } from './MenuDropdown';

export default {
  title: 'Components/MenuDropdown',
  component: MenuDropdown,
  argTypes: {
    label: { control: 'text' },
    items: { control: 'array' },
    onSelect: { action: 'Item selected' },
  },
} as Meta<MenuDropdownProps>;

const Template: StoryFn<MenuDropdownProps> = (args) => <MenuDropdown {...args} />;

export const Default = Template.bind({});
Default.args = {
  label: 'Open Menu',
  items: ['Profile', 'Settings', 'Logout'],
};
