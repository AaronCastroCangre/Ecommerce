import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Alert } from './Alert';

const meta: Meta<typeof Alert> = {
  title: 'Components/Alert',
  component: Alert,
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
type Story = StoryObj<typeof Alert>;

export const Info: Story = {
  args: {
    variant: 'info',
    title: 'Information',
    children: 'Your order is being processed and will be ready soon.',
  },
};

export const Success: Story = {
  args: {
    variant: 'success',
    title: 'Success!',
    children: 'Your order has been placed successfully.',
  },
};

export const Warning: Story = {
  args: {
    variant: 'warning',
    title: 'Warning',
    children: 'Your session will expire in 5 minutes.',
  },
};

export const Error: Story = {
  args: {
    variant: 'error',
    title: 'Error',
    children: 'There was a problem processing your payment.',
  },
};

export const WithoutTitle: Story = {
  args: {
    variant: 'info',
    children: 'This is an informational message without a title.',
  },
};

export const WithoutIcon: Story = {
  args: {
    variant: 'success',
    title: 'Order Confirmed',
    children: 'Thank you for your purchase!',
    icon: false,
  },
};

export const Dismissible: Story = {
  args: {
    variant: 'info',
    title: 'New Feature',
    children: 'We\'ve added a new feature to help you track your orders.',
    dismissible: true,
    onDismiss: () => alert('Dismissed!'),
  },
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <Alert variant="info" title="Information">
        Your delivery is on the way.
      </Alert>
      <Alert variant="success" title="Success">
        Payment completed successfully.
      </Alert>
      <Alert variant="warning" title="Warning">
        Low stock - only 3 items left.
      </Alert>
      <Alert variant="error" title="Error">
        Unable to process your request.
      </Alert>
    </div>
  ),
};

const DismissibleExample = () => {
  const [show, setShow] = React.useState(true);

  if (!show) {
    return (
      <button
        onClick={() => setShow(true)}
        style={{
          padding: '8px 16px',
          background: '#FF4940',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
        }}
      >
        Show Alert
      </button>
    );
  }

  return (
    <Alert
      variant="success"
      title="Order Placed"
      dismissible
      onDismiss={() => setShow(false)}
    >
      Your order #12345 has been placed and will arrive in 30 minutes.
    </Alert>
  );
};

export const DismissibleControlled: Story = {
  render: () => <DismissibleExample />,
};
