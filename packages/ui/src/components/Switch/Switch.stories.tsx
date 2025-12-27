import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Switch } from './Switch';

const meta: Meta<typeof Switch> = {
  title: 'Components/Switch',
  component: Switch,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Switch>;

export const Default: Story = {
  args: {
    label: 'Enable notifications',
  },
};

export const WithDescription: Story = {
  args: {
    label: 'Email notifications',
    description: 'Receive emails about your account activity',
  },
};

export const Checked: Story = {
  args: {
    label: 'Active',
    defaultChecked: true,
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled switch',
    disabled: true,
  },
};

export const DisabledChecked: Story = {
  args: {
    label: 'Disabled checked',
    disabled: true,
    defaultChecked: true,
  },
};

export const LabelLeft: Story = {
  args: {
    label: 'Dark mode',
    labelPosition: 'left',
  },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <Switch size="sm" label="Small switch" />
      <Switch size="md" label="Medium switch" />
      <Switch size="lg" label="Large switch" />
    </div>
  ),
};

export const WithoutLabel: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '16px' }}>
      <Switch size="sm" />
      <Switch size="md" />
      <Switch size="lg" />
    </div>
  ),
};

const ControlledSwitch = () => {
  const [checked, setChecked] = React.useState(false);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <Switch
        label="Controlled switch"
        checked={checked}
        onChange={(e) => setChecked(e.target.checked)}
      />
      <span style={{ fontSize: '14px', color: '#737373' }}>
        Status: {checked ? 'On' : 'Off'}
      </span>
    </div>
  );
};

export const Controlled: Story = {
  render: () => <ControlledSwitch />,
};

export const SettingsExample: Story = {
  render: () => (
    <div style={{
      width: '360px',
      padding: '20px',
      background: 'white',
      borderRadius: '12px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    }}>
      <h3 style={{ margin: '0 0 20px 0', fontSize: '18px', fontWeight: 600 }}>
        Notification Settings
      </h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <Switch
          label="Push notifications"
          description="Receive push notifications on your device"
          defaultChecked
        />
        <Switch
          label="Email notifications"
          description="Receive order updates via email"
          defaultChecked
        />
        <Switch
          label="SMS notifications"
          description="Receive text messages for delivery updates"
        />
        <Switch
          label="Marketing emails"
          description="Receive promotional offers and news"
        />
      </div>
    </div>
  ),
};
