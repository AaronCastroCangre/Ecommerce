import type { Meta, StoryObj } from '@storybook/react';
import { Text } from './Text';

const meta: Meta<typeof Text> = {
  title: 'Components/Text',
  component: Text,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Text>;

export const Default: Story = {
  args: {
    children: 'This is body text.',
  },
};

export const Headings: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <Text variant="h1">Heading 1</Text>
      <Text variant="h2">Heading 2</Text>
      <Text variant="h3">Heading 3</Text>
      <Text variant="h4">Heading 4</Text>
      <Text variant="h5">Heading 5</Text>
      <Text variant="h6">Heading 6</Text>
    </div>
  ),
};

export const BodyText: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <Text variant="body">Body text - Regular size for paragraphs and general content.</Text>
      <Text variant="body-sm">Body small - Smaller text for secondary information.</Text>
      <Text variant="caption">Caption - Very small text for labels and metadata.</Text>
      <Text variant="overline">Overline - Uppercase small text for categories.</Text>
    </div>
  ),
};

export const Weights: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <Text weight="normal">Normal weight</Text>
      <Text weight="medium">Medium weight</Text>
      <Text weight="semibold">Semibold weight</Text>
      <Text weight="bold">Bold weight</Text>
    </div>
  ),
};

export const Colors: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <Text color="default">Default color</Text>
      <Text color="muted">Muted color</Text>
      <Text color="brand">Brand color</Text>
      <Text color="positive">Positive color</Text>
      <Text color="negative">Negative color</Text>
      <Text color="warning">Warning color</Text>
    </div>
  ),
};

export const Alignment: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '400px' }}>
      <Text align="left">Left aligned text</Text>
      <Text align="center">Center aligned text</Text>
      <Text align="right">Right aligned text</Text>
    </div>
  ),
};

export const Truncated: Story = {
  render: () => (
    <div style={{ width: '200px' }}>
      <Text truncate>
        This is a very long text that will be truncated with an ellipsis when it overflows the container.
      </Text>
    </div>
  ),
};

export const CustomElement: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <Text as="span" variant="body" color="brand">
        Rendered as span
      </Text>
      <Text as="div" variant="body-sm" color="muted">
        Rendered as div
      </Text>
      <Text as="label" variant="caption" weight="medium">
        Rendered as label
      </Text>
    </div>
  ),
};

export const ProductCard: Story = {
  render: () => (
    <div style={{
      width: '280px',
      padding: '16px',
      background: 'white',
      borderRadius: '12px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    }}>
      <Text variant="overline" color="brand" weight="semibold">
        Featured
      </Text>
      <Text variant="h5" weight="semibold" style={{ marginTop: '8px' }}>
        Classic Burger
      </Text>
      <Text variant="body-sm" color="muted" style={{ marginTop: '4px' }}>
        Juicy beef patty with fresh vegetables and special sauce.
      </Text>
      <Text variant="h4" color="brand" weight="bold" style={{ marginTop: '12px' }}>
        $12.99
      </Text>
    </div>
  ),
};

export const Typography: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', maxWidth: '600px' }}>
      <div>
        <Text variant="overline" color="muted">Category</Text>
        <Text variant="h2">Article Title Goes Here</Text>
        <Text variant="body-sm" color="muted" style={{ marginTop: '8px' }}>
          Published on December 26, 2024 • 5 min read
        </Text>
      </div>
      <Text variant="body">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
        incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis
        nostrud exercitation ullamco laboris.
      </Text>
      <Text variant="body">
        Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore
        eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.
      </Text>
    </div>
  ),
};
