import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Tabs } from './Tabs';

const meta: Meta<typeof Tabs> = {
  title: 'Components/Tabs',
  component: Tabs,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div style={{ width: '500px' }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Tabs>;

const basicTabs = [
  { id: 'details', label: 'Details', content: <p>Product details and specifications go here.</p> },
  { id: 'reviews', label: 'Reviews', content: <p>Customer reviews and ratings.</p> },
  { id: 'shipping', label: 'Shipping', content: <p>Shipping information and delivery options.</p> },
];

export const Default: Story = {
  args: {
    tabs: basicTabs,
  },
};

export const Line: Story = {
  args: {
    tabs: basicTabs,
    variant: 'line',
  },
};

export const Enclosed: Story = {
  args: {
    tabs: basicTabs,
    variant: 'enclosed',
  },
};

export const Pills: Story = {
  args: {
    tabs: basicTabs,
    variant: 'pills',
  },
};

export const FullWidth: Story = {
  args: {
    tabs: basicTabs,
    fullWidth: true,
  },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <div>
        <p style={{ marginBottom: '8px', fontSize: '14px', color: '#737373' }}>Small</p>
        <Tabs tabs={basicTabs} size="sm" />
      </div>
      <div>
        <p style={{ marginBottom: '8px', fontSize: '14px', color: '#737373' }}>Medium</p>
        <Tabs tabs={basicTabs} size="md" />
      </div>
      <div>
        <p style={{ marginBottom: '8px', fontSize: '14px', color: '#737373' }}>Large</p>
        <Tabs tabs={basicTabs} size="lg" />
      </div>
    </div>
  ),
};

const HomeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" width="16" height="16">
    <path fillRule="evenodd" d="M9.293 2.293a1 1 0 011.414 0l7 7A1 1 0 0117 11h-1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-3a1 1 0 00-1-1H9a1 1 0 00-1 1v3a1 1 0 01-1 1H5a1 1 0 01-1-1v-6H3a1 1 0 01-.707-1.707l7-7z" clipRule="evenodd" />
  </svg>
);

const OrderIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" width="16" height="16">
    <path fillRule="evenodd" d="M6 5v1H4.667a1.75 1.75 0 00-1.743 1.598l-.826 9.5A1.75 1.75 0 003.84 19H16.16a1.75 1.75 0 001.743-1.902l-.826-9.5A1.75 1.75 0 0015.333 6H14V5a4 4 0 00-8 0zm4-2.5A2.5 2.5 0 007.5 5v1h5V5A2.5 2.5 0 0010 2.5z" clipRule="evenodd" />
  </svg>
);

const UserIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" width="16" height="16">
    <path d="M10 8a3 3 0 100-6 3 3 0 000 6zM3.465 14.493a1.23 1.23 0 00.41 1.412A9.957 9.957 0 0010 18c2.31 0 4.438-.784 6.131-2.1.43-.333.604-.903.408-1.41a7.002 7.002 0 00-13.074.003z" />
  </svg>
);

const tabsWithIcons = [
  { id: 'home', label: 'Home', icon: <HomeIcon />, content: <p>Welcome to your dashboard.</p> },
  { id: 'orders', label: 'Orders', icon: <OrderIcon />, content: <p>Your recent orders.</p> },
  { id: 'profile', label: 'Profile', icon: <UserIcon />, content: <p>Your profile settings.</p> },
];

export const WithIcons: Story = {
  args: {
    tabs: tabsWithIcons,
  },
};

export const WithIconsPills: Story = {
  args: {
    tabs: tabsWithIcons,
    variant: 'pills',
  },
};

const tabsWithDisabled = [
  { id: 'active', label: 'Active Orders', content: <p>Your active orders.</p> },
  { id: 'completed', label: 'Completed', content: <p>Completed orders.</p> },
  { id: 'cancelled', label: 'Cancelled', content: <p>Cancelled orders.</p>, disabled: true },
];

export const WithDisabledTab: Story = {
  args: {
    tabs: tabsWithDisabled,
  },
};

const ControlledTabs = () => {
  const [activeTab, setActiveTab] = React.useState('details');
  return (
    <div>
      <Tabs
        tabs={basicTabs}
        activeTab={activeTab}
        onChange={setActiveTab}
      />
      <p style={{ marginTop: '16px', fontSize: '14px', color: '#737373' }}>
        Active tab: <strong>{activeTab}</strong>
      </p>
    </div>
  );
};

export const Controlled: Story = {
  render: () => <ControlledTabs />,
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <div>
        <p style={{ marginBottom: '8px', fontWeight: 500 }}>Line</p>
        <Tabs tabs={basicTabs} variant="line" />
      </div>
      <div>
        <p style={{ marginBottom: '8px', fontWeight: 500 }}>Enclosed</p>
        <Tabs tabs={basicTabs} variant="enclosed" />
      </div>
      <div>
        <p style={{ marginBottom: '8px', fontWeight: 500 }}>Pills</p>
        <Tabs tabs={basicTabs} variant="pills" />
      </div>
    </div>
  ),
};
