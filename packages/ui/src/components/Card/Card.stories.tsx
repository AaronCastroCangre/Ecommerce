import type { Meta, StoryObj } from '@storybook/react';
import { Card } from './Card';
import { Button } from '../Button';

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['elevated', 'outlined', 'filled'],
      description: 'Visual style variant of the card',
    },
    padding: {
      control: 'select',
      options: ['none', 'sm', 'md', 'lg'],
      description: 'Padding size',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Card>;

// Basic Variants
export const Elevated: Story = {
  args: {
    variant: 'elevated',
    children: (
      <Card.Body>
        <h3 style={{ margin: '0 0 8px 0', fontSize: '18px', fontWeight: 600 }}>
          Elevated Card
        </h3>
        <p style={{ margin: 0, color: '#737373' }}>
          This card has a shadow that creates depth and elevation.
        </p>
      </Card.Body>
    ),
  },
  decorators: [
    (Story) => (
      <div style={{ width: '320px' }}>
        <Story />
      </div>
    ),
  ],
};

export const Outlined: Story = {
  args: {
    variant: 'outlined',
    children: (
      <Card.Body>
        <h3 style={{ margin: '0 0 8px 0', fontSize: '18px', fontWeight: 600 }}>
          Outlined Card
        </h3>
        <p style={{ margin: 0, color: '#737373' }}>
          This card has a border instead of a shadow.
        </p>
      </Card.Body>
    ),
  },
  decorators: [
    (Story) => (
      <div style={{ width: '320px' }}>
        <Story />
      </div>
    ),
  ],
};

export const Filled: Story = {
  args: {
    variant: 'filled',
    children: (
      <Card.Body>
        <h3 style={{ margin: '0 0 8px 0', fontSize: '18px', fontWeight: 600 }}>
          Filled Card
        </h3>
        <p style={{ margin: 0, color: '#737373' }}>
          This card has a subtle background fill.
        </p>
      </Card.Body>
    ),
  },
  decorators: [
    (Story) => (
      <div style={{ width: '320px' }}>
        <Story />
      </div>
    ),
  ],
};

// With Header and Footer
export const WithHeaderAndFooter: Story = {
  args: {
    variant: 'elevated',
  },
  render: (args) => (
    <Card {...args}>
      <Card.Header>
        <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 600 }}>
          Card Header
        </h3>
      </Card.Header>
      <Card.Body>
        <p style={{ margin: 0, color: '#737373' }}>
          This is the main content area of the card. You can put any content here.
        </p>
      </Card.Body>
      <Card.Footer>
        <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
          <Button variant="ghost" size="sm">Cancel</Button>
          <Button variant="primary" size="sm">Save</Button>
        </div>
      </Card.Footer>
    </Card>
  ),
  decorators: [
    (Story) => (
      <div style={{ width: '400px' }}>
        <Story />
      </div>
    ),
  ],
};

// With Image
export const WithImage: Story = {
  args: {
    variant: 'elevated',
  },
  render: (args) => (
    <Card {...args}>
      <Card.Image
        src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=200&fit=crop"
        alt="Healthy food bowl"
        style={{ height: '180px' }}
      />
      <Card.Body>
        <h3 style={{ margin: '0 0 8px 0', fontSize: '18px', fontWeight: 600 }}>
          Healthy Bowl
        </h3>
        <p style={{ margin: '0 0 12px 0', color: '#737373', fontSize: '14px' }}>
          Fresh ingredients, perfectly balanced nutrition.
        </p>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: '20px', fontWeight: 700, color: '#FF4940' }}>
            $12.99
          </span>
          <Button size="sm">Order Now</Button>
        </div>
      </Card.Body>
    </Card>
  ),
  decorators: [
    (Story) => (
      <div style={{ width: '320px' }}>
        <Story />
      </div>
    ),
  ],
};

// Product Card Example
export const ProductCard: Story = {
  render: () => (
    <Card variant="elevated">
      <Card.Image
        src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=200&fit=crop"
        alt="Delicious burger"
        style={{ height: '160px' }}
      />
      <Card.Body>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
          <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 600 }}>
            Classic Burger
          </h3>
          <span style={{
            background: '#22c55e',
            color: 'white',
            padding: '2px 8px',
            borderRadius: '12px',
            fontSize: '12px',
            fontWeight: 500,
          }}>
            Popular
          </span>
        </div>
        <p style={{ margin: '0 0 12px 0', color: '#737373', fontSize: '14px' }}>
          Juicy beef patty with fresh vegetables
        </p>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
          <span style={{ color: '#737373', fontSize: '14px' }}>15-20 min</span>
          <span style={{ color: '#d4d4d4' }}>•</span>
          <span style={{ color: '#737373', fontSize: '14px' }}>Free delivery</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: '20px', fontWeight: 700, color: '#FF4940' }}>
            $9.99
          </span>
          <Button size="sm" leftIcon={
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
          }>
            Add
          </Button>
        </div>
      </Card.Body>
    </Card>
  ),
  decorators: [
    (Story) => (
      <div style={{ width: '280px' }}>
        <Story />
      </div>
    ),
  ],
};

// All Variants Showcase
export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
      <div style={{ width: '280px' }}>
        <Card variant="elevated">
          <Card.Body>
            <h3 style={{ margin: '0 0 8px 0', fontSize: '16px', fontWeight: 600 }}>
              Elevated
            </h3>
            <p style={{ margin: 0, color: '#737373', fontSize: '14px' }}>
              Shadow creates depth
            </p>
          </Card.Body>
        </Card>
      </div>
      <div style={{ width: '280px' }}>
        <Card variant="outlined">
          <Card.Body>
            <h3 style={{ margin: '0 0 8px 0', fontSize: '16px', fontWeight: 600 }}>
              Outlined
            </h3>
            <p style={{ margin: 0, color: '#737373', fontSize: '14px' }}>
              Border defines edges
            </p>
          </Card.Body>
        </Card>
      </div>
      <div style={{ width: '280px' }}>
        <Card variant="filled">
          <Card.Body>
            <h3 style={{ margin: '0 0 8px 0', fontSize: '16px', fontWeight: 600 }}>
              Filled
            </h3>
            <p style={{ margin: 0, color: '#737373', fontSize: '14px' }}>
              Subtle background
            </p>
          </Card.Body>
        </Card>
      </div>
    </div>
  ),
};
