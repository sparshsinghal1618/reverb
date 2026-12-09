import type { Meta, StoryObj } from '@storybook/react-vite';

import { ReVerbJam } from '@reverb/ui';

const meta = {
  title: 'Remote/ReVerbJam/Error',
  component: ReVerbJam.Error,
  tags: ['autodocs'],
} satisfies Meta<typeof ReVerbJam.Error>;

export default meta;
type Story = StoryObj<typeof ReVerbJam.Error>;

export const Default: Story = {
  render: () => (
    <ReVerbJam>
      <ReVerbJam.Error
        labels={{
          title: 'Could not connect to ReVerb',
          subtitle:
            'Make sure ReVerb is running and ReVerb Jam is enabled in Settings',
        }}
      />
    </ReVerbJam>
  ),
};
