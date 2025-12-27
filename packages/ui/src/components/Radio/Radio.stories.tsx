import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Radio, RadioGroup } from './Radio';

const meta: Meta<typeof RadioGroup> = {
  title: 'Components/Radio',
  component: RadioGroup,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof RadioGroup>;

const deliveryOptions = [
  { value: 'standard', label: 'Standard Delivery', description: '3-5 business days' },
  { value: 'express', label: 'Express Delivery', description: '1-2 business days' },
  { value: 'same-day', label: 'Same Day Delivery', description: 'Order before 2pm' },
];

export const Default: Story = {
  args: {
    name: 'delivery',
    options: deliveryOptions,
    label: 'Delivery Method',
  },
};

export const Horizontal: Story = {
  args: {
    name: 'size',
    options: [
      { value: 's', label: 'S' },
      { value: 'm', label: 'M' },
      { value: 'l', label: 'L' },
      { value: 'xl', label: 'XL' },
    ],
    label: 'Size',
    direction: 'horizontal',
  },
};

export const WithError: Story = {
  args: {
    name: 'payment',
    options: [
      { value: 'card', label: 'Credit Card' },
      { value: 'cash', label: 'Cash on Delivery' },
    ],
    label: 'Payment Method',
    error: 'Please select a payment method',
  },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <RadioGroup name="sm" size="sm" options={[{ value: '1', label: 'Small' }]} />
      <RadioGroup name="md" size="md" options={[{ value: '1', label: 'Medium' }]} />
      <RadioGroup name="lg" size="lg" options={[{ value: '1', label: 'Large' }]} />
    </div>
  ),
};

const ControlledRadio = () => {
  const [value, setValue] = React.useState('standard');
  return (
    <RadioGroup
      name="controlled"
      options={deliveryOptions}
      value={value}
      onChange={setValue}
      label="Delivery Method"
    />
  );
};

export const Controlled: Story = {
  render: () => <ControlledRadio />,
};
