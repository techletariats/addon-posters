import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { WeeklyMeetup } from '.';

const meta: Meta<typeof WeeklyMeetup> = {
    title: 'Example/WeeklyMeetup',
    component: WeeklyMeetup,
    parameters: {
        layout: 'fullscreen',
    },
};

export default meta;
type Story = StoryObj<typeof WeeklyMeetup>;

export const Default: Story = {
    args: {
        title: 'Weekly Meetup'
    }
};
