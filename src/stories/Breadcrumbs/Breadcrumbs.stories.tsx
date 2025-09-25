import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { Breadcrumbs, BreadcrumbsProps } from './Breadcrumbs';

export default {
  title: 'Components/Breadcrumbs',
  component: Breadcrumbs,
  argTypes: {
    items: { control: 'array' },
    onNavigate: { action: 'Breadcrumb clicked' },
  },
} as Meta<BreadcrumbsProps>;

const Template: StoryFn<BreadcrumbsProps> = (args) => <Breadcrumbs {...args} />;

export const Default = Template.bind({});
Default.args = {
  items: ['Home', 'Library', 'Data'],
};
