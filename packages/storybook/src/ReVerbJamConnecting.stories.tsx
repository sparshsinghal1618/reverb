import type { Meta, StoryObj } from '@storybook/react-vite';

import { ReVerbJam } from '@reverb/ui';

const meta = {
  title: 'Remote/ReVerbJam/Connecting',
  component: ReVerbJam.Connecting,
  tags: ['autodocs'],
} satisfies Meta<typeof ReVerbJam.Connecting>;

export default meta;
type Story = StoryObj<typeof ReVerbJam.Connecting>;

export const Default: Story = {
  render: () => (
    <ReVerbJam>
      <ReVerbJam.Connecting
        labels={{
          title: 'Connecting to ReVerb...',
          subtitle: 'Make sure ReVerb is running and ReVerb Jam is enabled',
        }}
      />
    </ReVerbJam>
  ),
};
