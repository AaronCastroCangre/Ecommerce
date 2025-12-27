import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { QuantitySelector } from './QuantitySelector';

const meta: Meta<typeof QuantitySelector> = {
  title: 'Components/QuantitySelector',
  component: QuantitySelector,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof QuantitySelector>;

const ControlledQuantity = (props: Partial<React.ComponentProps<typeof QuantitySelector>>) => {
  const [value, setValue] = React.useState(1);
  return <QuantitySelector value={value} onChange={setValue} {...props} />;
};

export const Default: Story = {
  render: () => <ControlledQuantity />,
};

export const WithMinMax: Story = {
  render: () => <ControlledQuantity min={1} max={10} />,
};

export const Disabled: Story = {
  render: () => <ControlledQuantity disabled />,
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'flex-start' }}>
      <ControlledQuantity size="sm" />
      <ControlledQuantity size="md" />
      <ControlledQuantity size="lg" />
    </div>
  ),
};

export const ProductExample: Story = {
  render: () => {
    const [qty, setQty] = React.useState(1);
    const price = 12.99;
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '24px',
        padding: '16px',
        background: 'white',
        borderRadius: '12px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      }}>
        <div>
          <div style={{ fontWeight: 600, marginBottom: '4px' }}>Classic Burger</div>
          <div style={{ color: '#FF4940', fontWeight: 700 }}>${price.toFixed(2)}</div>
        </div>
        <QuantitySelector value={qty} onChange={setQty} min={1} max={10} />
        <div style={{ fontWeight: 600, color: '#171717' }}>
          ${(price * qty).toFixed(2)}
        </div>
      </div>
    );
  },
};
