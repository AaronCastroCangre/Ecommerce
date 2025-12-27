import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Select } from './Select';

const meta: Meta<typeof Select> = {
  title: 'Components/Select',
  component: Select,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['outline', 'filled'],
      description: 'Visual style variant',
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Size of the select',
    },
    label: {
      control: 'text',
      description: 'Label text',
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder text',
    },
    helperText: {
      control: 'text',
      description: 'Helper text below select',
    },
    error: {
      control: 'text',
      description: 'Error message',
    },
    disabled: {
      control: 'boolean',
      description: 'Disabled state',
    },
    required: {
      control: 'boolean',
      description: 'Required field',
    },
    searchable: {
      control: 'boolean',
      description: 'Enable search',
    },
    fullWidth: {
      control: 'boolean',
      description: 'Full width select',
    },
  },
  decorators: [
    (Story) => (
      <div style={{ width: '320px', minHeight: '350px', paddingBottom: '20px' }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Select>;

const fruitOptions = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry' },
  { value: 'grape', label: 'Grape' },
  { value: 'orange', label: 'Orange' },
  { value: 'mango', label: 'Mango' },
  { value: 'strawberry', label: 'Strawberry' },
  { value: 'watermelon', label: 'Watermelon' },
];

const countryOptions = [
  { value: 'co', label: 'Colombia' },
  { value: 'mx', label: 'Mexico' },
  { value: 'br', label: 'Brazil' },
  { value: 'ar', label: 'Argentina' },
  { value: 'pe', label: 'Peru' },
  { value: 'cl', label: 'Chile' },
  { value: 'ec', label: 'Ecuador' },
  { value: 'us', label: 'United States' },
];

// Default
export const Default: Story = {
  args: {
    options: fruitOptions,
    placeholder: 'Select a fruit',
  },
};

// With Label
export const WithLabel: Story = {
  args: {
    label: 'Favorite Fruit',
    options: fruitOptions,
    placeholder: 'Select a fruit',
  },
};

// With Helper Text
export const WithHelperText: Story = {
  args: {
    label: 'Favorite Fruit',
    options: fruitOptions,
    placeholder: 'Select a fruit',
    helperText: 'Choose your favorite fruit from the list',
  },
};

// Required
export const Required: Story = {
  args: {
    label: 'Country',
    options: countryOptions,
    placeholder: 'Select a country',
    required: true,
  },
};

// With Error
export const WithError: Story = {
  args: {
    label: 'Country',
    options: countryOptions,
    placeholder: 'Select a country',
    error: 'Please select a country',
  },
};

// Disabled
export const Disabled: Story = {
  args: {
    label: 'Country',
    options: countryOptions,
    placeholder: 'Select a country',
    disabled: true,
  },
};

// Searchable
export const Searchable: Story = {
  args: {
    label: 'Country',
    options: countryOptions,
    placeholder: 'Select a country',
    searchable: true,
    searchPlaceholder: 'Search countries...',
  },
};

// Variants
export const Outline: Story = {
  args: {
    variant: 'outline',
    label: 'Outline',
    options: fruitOptions,
    placeholder: 'Select a fruit',
  },
};

export const Filled: Story = {
  args: {
    variant: 'filled',
    label: 'Filled',
    options: fruitOptions,
    placeholder: 'Select a fruit',
  },
};

// Sizes
export const Small: Story = {
  args: {
    size: 'sm',
    label: 'Small',
    options: fruitOptions,
    placeholder: 'Select a fruit',
  },
};

export const Medium: Story = {
  args: {
    size: 'md',
    label: 'Medium',
    options: fruitOptions,
    placeholder: 'Select a fruit',
  },
};

export const Large: Story = {
  args: {
    size: 'lg',
    label: 'Large',
    options: fruitOptions,
    placeholder: 'Select a fruit',
  },
};

// With Disabled Options
const optionsWithDisabled = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana', disabled: true },
  { value: 'cherry', label: 'Cherry' },
  { value: 'grape', label: 'Grape', disabled: true },
  { value: 'orange', label: 'Orange' },
];

export const WithDisabledOptions: Story = {
  args: {
    label: 'Fruit',
    options: optionsWithDisabled,
    placeholder: 'Select a fruit',
    helperText: 'Some options are disabled',
  },
};

// Controlled Example
const ControlledSelect = () => {
  const [value, setValue] = React.useState('');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', minHeight: '350px' }}>
      <Select
        label="Country"
        options={countryOptions}
        value={value}
        onChange={setValue}
        placeholder="Select a country"
        searchable
      />
      <p style={{ fontSize: '14px', color: '#737373' }}>
        Selected value: <strong>{value || 'none'}</strong>
      </p>
    </div>
  );
};

export const Controlled: Story = {
  render: () => <ControlledSelect />,
};

// All Variants
export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', minHeight: '400px' }}>
      <Select
        variant="outline"
        label="Outline"
        options={fruitOptions}
        placeholder="Select a fruit"
      />
      <Select
        variant="filled"
        label="Filled"
        options={fruitOptions}
        placeholder="Select a fruit"
      />
    </div>
  ),
};

// All Sizes
export const AllSizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', minHeight: '500px' }}>
      <Select
        size="sm"
        label="Small"
        options={fruitOptions}
        placeholder="Select a fruit"
      />
      <Select
        size="md"
        label="Medium"
        options={fruitOptions}
        placeholder="Select a fruit"
      />
      <Select
        size="lg"
        label="Large"
        options={fruitOptions}
        placeholder="Select a fruit"
      />
    </div>
  ),
};

// Form Example
const deliveryOptions = [
  { value: 'standard', label: 'Standard Delivery (3-5 days)' },
  { value: 'express', label: 'Express Delivery (1-2 days)' },
  { value: 'same-day', label: 'Same Day Delivery' },
  { value: 'pickup', label: 'Store Pickup' },
];

const paymentOptions = [
  { value: 'card', label: 'Credit/Debit Card' },
  { value: 'paypal', label: 'PayPal' },
  { value: 'apple', label: 'Apple Pay' },
  { value: 'google', label: 'Google Pay' },
  { value: 'cash', label: 'Cash on Delivery' },
];

export const FormExample: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <Select
        label="Delivery Country"
        options={countryOptions}
        placeholder="Select country"
        searchable
        required
      />
      <Select
        label="Delivery Method"
        options={deliveryOptions}
        placeholder="Select delivery method"
        required
      />
      <Select
        label="Payment Method"
        options={paymentOptions}
        placeholder="Select payment method"
        required
      />
    </div>
  ),
  decorators: [
    (Story) => (
      <div style={{ width: '380px', minHeight: '500px' }}>
        <Story />
      </div>
    ),
  ],
};

// Long Options List
const categoryOptions = [
  { value: 'food', label: 'Food & Beverages' },
  { value: 'grocery', label: 'Grocery' },
  { value: 'pharmacy', label: 'Pharmacy' },
  { value: 'electronics', label: 'Electronics' },
  { value: 'fashion', label: 'Fashion' },
  { value: 'beauty', label: 'Beauty & Personal Care' },
  { value: 'home', label: 'Home & Living' },
  { value: 'sports', label: 'Sports & Outdoors' },
  { value: 'toys', label: 'Toys & Games' },
  { value: 'books', label: 'Books & Stationery' },
  { value: 'pets', label: 'Pet Supplies' },
  { value: 'automotive', label: 'Automotive' },
  { value: 'garden', label: 'Garden & Outdoor' },
  { value: 'office', label: 'Office Supplies' },
];

export const LongOptionsList: Story = {
  args: {
    label: 'Category',
    options: categoryOptions,
    placeholder: 'Select a category',
    searchable: true,
    searchPlaceholder: 'Search categories...',
  },
  decorators: [
    (Story) => (
      <div style={{ width: '320px', minHeight: '400px' }}>
        <Story />
      </div>
    ),
  ],
};
