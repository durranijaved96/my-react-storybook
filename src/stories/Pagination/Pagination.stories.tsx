import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { Pagination, PaginationProps } from './Pagination';

export default {
  title: 'Components/Pagination',
  component: Pagination,
  argTypes: {
    page: { control: 'number' },
    totalPages: { control: 'number' },
    onChange: { action: 'Page changed' },
  },
} as Meta<PaginationProps>;

const Template: StoryFn<PaginationProps> = (args) => <Pagination {...args} />;

export const Default = Template.bind({});
Default.args = {
  page: 2,
  totalPages: 5,
};
