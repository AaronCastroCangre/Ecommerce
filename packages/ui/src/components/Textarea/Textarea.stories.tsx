import type { Meta, StoryObj } from '@storybook/react';
import { Textarea } from './Textarea';

const meta: Meta<typeof Textarea> = {
  title: 'Components/Textarea',
  component: Textarea,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div style={{ width: '400px' }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Textarea>;

export const Default: Story = {
  args: {
    placeholder: 'Enter your message...',
  },
};

export const WithLabel: Story = {
  args: {
    label: 'Message',
    placeholder: 'Type your message here...',
  },
};

export const WithHelperText: Story = {
  args: {
    label: 'Feedback',
    placeholder: 'Tell us what you think...',
    helperText: 'Your feedback helps us improve',
  },
};

export const Required: Story = {
  args: {
    label: 'Description',
    placeholder: 'Enter description...',
    required: true,
  },
};

export const WithError: Story = {
  args: {
    label: 'Review',
    placeholder: 'Write your review...',
    error: 'Review must be at least 20 characters',
  },
};

export const Disabled: Story = {
  args: {
    label: 'Notes',
    placeholder: 'Enter notes...',
    disabled: true,
    value: 'This textarea is disabled',
  },
};

export const WithCharacterCount: Story = {
  args: {
    label: 'Bio',
    placeholder: 'Tell us about yourself...',
    showCount: true,
    maxLength: 200,
  },
};

export const Outline: Story = {
  args: {
    variant: 'outline',
    label: 'Outline',
    placeholder: 'Outline variant...',
  },
};

export const Filled: Story = {
  args: {
    variant: 'filled',
    label: 'Filled',
    placeholder: 'Filled variant...',
  },
};

export const NoResize: Story = {
  args: {
    label: 'Fixed Size',
    placeholder: 'Cannot resize...',
    resize: 'none',
  },
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <Textarea variant="outline" label="Outline" placeholder="Outline variant..." />
      <Textarea variant="filled" label="Filled" placeholder="Filled variant..." />
    </div>
  ),
};

export const ReviewForm: Story = {
  render: () => (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
      padding: '24px',
      background: 'white',
      borderRadius: '12px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    }}>
      <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 600 }}>Write a Review</h3>
      <Textarea
        label="Your Review"
        placeholder="Share your experience with this product..."
        showCount
        maxLength={500}
        required
      />
      <button
        style={{
          height: '40px',
          background: '#FF4940',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          fontWeight: 500,
          cursor: 'pointer',
        }}
      >
        Submit Review
      </button>
    </div>
  ),
};
