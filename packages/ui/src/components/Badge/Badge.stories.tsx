import type { Meta, StoryObj } from '@storybook/react';
import { Badge } from './Badge';

const meta: Meta<typeof Badge> = {
  title: 'Components/Badge',
  component: Badge,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['solid', 'subtle', 'outline'],
      description: 'Visual style variant',
    },
    color: {
      control: 'select',
      options: ['brand', 'positive', 'negative', 'warning', 'neutral'],
      description: 'Color scheme',
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Size of the badge',
    },
    dot: {
      control: 'boolean',
      description: 'Show a dot indicator',
    },
    removable: {
      control: 'boolean',
      description: 'Show remove button',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Badge>;

// Default
export const Default: Story = {
  args: {
    children: 'Badge',
  },
};

// Variants
export const Solid: Story = {
  args: {
    variant: 'solid',
    children: 'Solid',
  },
};

export const Subtle: Story = {
  args: {
    variant: 'subtle',
    children: 'Subtle',
  },
};

export const Outline: Story = {
  args: {
    variant: 'outline',
    children: 'Outline',
  },
};

// Colors
export const Brand: Story = {
  args: {
    color: 'brand',
    children: 'Brand',
  },
};

export const Positive: Story = {
  args: {
    color: 'positive',
    children: 'Success',
  },
};

export const Negative: Story = {
  args: {
    color: 'negative',
    children: 'Error',
  },
};

export const Warning: Story = {
  args: {
    color: 'warning',
    children: 'Warning',
  },
};

export const Neutral: Story = {
  args: {
    color: 'neutral',
    children: 'Neutral',
  },
};

// Sizes
export const Small: Story = {
  args: {
    size: 'sm',
    children: 'Small',
  },
};

export const Medium: Story = {
  args: {
    size: 'md',
    children: 'Medium',
  },
};

export const Large: Story = {
  args: {
    size: 'lg',
    children: 'Large',
  },
};

// With Dot
export const WithDot: Story = {
  args: {
    dot: true,
    children: 'With Dot',
  },
};

// Removable
export const Removable: Story = {
  args: {
    removable: true,
    children: 'Removable',
    onRemove: () => alert('Badge removed!'),
  },
};

// All Variants Showcase
export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
      <Badge variant="solid">Solid</Badge>
      <Badge variant="subtle">Subtle</Badge>
      <Badge variant="outline">Outline</Badge>
    </div>
  ),
};

// All Colors Showcase
export const AllColors: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
      <Badge color="brand">Brand</Badge>
      <Badge color="positive">Positive</Badge>
      <Badge color="negative">Negative</Badge>
      <Badge color="warning">Warning</Badge>
      <Badge color="neutral">Neutral</Badge>
    </div>
  ),
};

// All Colors Solid
export const AllColorsSolid: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
      <Badge variant="solid" color="brand">Brand</Badge>
      <Badge variant="solid" color="positive">Positive</Badge>
      <Badge variant="solid" color="negative">Negative</Badge>
      <Badge variant="solid" color="warning">Warning</Badge>
      <Badge variant="solid" color="neutral">Neutral</Badge>
    </div>
  ),
};

// All Sizes Showcase
export const AllSizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
      <Badge size="sm">Small</Badge>
      <Badge size="md">Medium</Badge>
      <Badge size="lg">Large</Badge>
    </div>
  ),
};

// Status Badges Example
export const StatusBadges: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
      <Badge color="positive" dot>Active</Badge>
      <Badge color="warning" dot>Pending</Badge>
      <Badge color="negative" dot>Inactive</Badge>
      <Badge color="neutral" dot>Draft</Badge>
    </div>
  ),
};

// Tags Example
export const TagsExample: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
      <Badge variant="subtle" color="brand" removable>React</Badge>
      <Badge variant="subtle" color="positive" removable>TypeScript</Badge>
      <Badge variant="subtle" color="warning" removable>Tailwind</Badge>
      <Badge variant="subtle" color="neutral" removable>Storybook</Badge>
    </div>
  ),
};

// Order Status Example
export const OrderStatus: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <span style={{ width: '100px', color: '#737373' }}>Order #1234</span>
        <Badge variant="solid" color="positive">Delivered</Badge>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <span style={{ width: '100px', color: '#737373' }}>Order #1235</span>
        <Badge variant="solid" color="brand">In Transit</Badge>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <span style={{ width: '100px', color: '#737373' }}>Order #1236</span>
        <Badge variant="solid" color="warning">Preparing</Badge>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <span style={{ width: '100px', color: '#737373' }}>Order #1237</span>
        <Badge variant="solid" color="negative">Cancelled</Badge>
      </div>
    </div>
  ),
};
