import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Modal } from './Modal';
import { Button } from '../Button';
import { Input } from '../Input';

const meta: Meta<typeof Modal> = {
  title: 'Components/Modal',
  component: Modal,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A modal dialog component with accessibility features, animations, and Rappi styling.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'xl', 'full'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Modal>;

const ModalDemo = ({ size = 'md', ...props }: Partial<React.ComponentProps<typeof Modal>>) => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Open Modal</Button>
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} size={size} {...props}>
        <Modal.Header>Modal Title</Modal.Header>
        <Modal.Body>
          <p className="text-neutral-600">
            This is the modal content. You can put any content here including forms,
            images, or other components.
          </p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="ghost" onClick={() => setIsOpen(false)}>
            Cancel
          </Button>
          <Button onClick={() => setIsOpen(false)}>Confirm</Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export const Default: Story = {
  render: () => <ModalDemo />,
};

export const Sizes: Story = {
  render: () => {
    const [openModal, setOpenModal] = React.useState<string | null>(null);

    const sizes = ['sm', 'md', 'lg', 'xl', 'full'] as const;

    return (
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
        {sizes.map((size) => (
          <React.Fragment key={size}>
            <Button variant="outline" onClick={() => setOpenModal(size)}>
              {size.toUpperCase()}
            </Button>
            <Modal
              isOpen={openModal === size}
              onClose={() => setOpenModal(null)}
              size={size}
            >
              <Modal.Header>{size.toUpperCase()} Modal</Modal.Header>
              <Modal.Body>
                <p className="text-neutral-600">
                  This is a {size} sized modal. The width adjusts based on the size prop.
                </p>
              </Modal.Body>
              <Modal.Footer>
                <Button onClick={() => setOpenModal(null)}>Close</Button>
              </Modal.Footer>
            </Modal>
          </React.Fragment>
        ))}
      </div>
    );
  },
};

export const WithForm: Story = {
  render: () => {
    const [isOpen, setIsOpen] = React.useState(false);

    return (
      <>
        <Button onClick={() => setIsOpen(true)}>Open Login Modal</Button>
        <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} size="sm">
          <Modal.Header>Sign In</Modal.Header>
          <Modal.Body>
            <form className="space-y-4">
              <Input
                label="Email"
                type="email"
                placeholder="Enter your email"
                fullWidth
              />
              <Input
                label="Password"
                type="password"
                placeholder="Enter your password"
                fullWidth
              />
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-sm text-neutral-600">
                  <input type="checkbox" className="rounded" />
                  Remember me
                </label>
                <a href="#" className="text-sm text-brand-500 hover:text-brand-600">
                  Forgot password?
                </a>
              </div>
            </form>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="ghost" onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setIsOpen(false)}>Sign In</Button>
          </Modal.Footer>
        </Modal>
      </>
    );
  },
};

export const ConfirmationDialog: Story = {
  render: () => {
    const [isOpen, setIsOpen] = React.useState(false);

    return (
      <>
        <Button variant="outline" onClick={() => setIsOpen(true)}>
          Delete Item
        </Button>
        <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} size="sm">
          <Modal.Header>Confirm Deletion</Modal.Header>
          <Modal.Body>
            <div className="flex flex-col items-center text-center py-4">
              <div className="w-16 h-16 rounded-full bg-negative-100 flex items-center justify-center mb-4">
                <svg
                  className="w-8 h-8 text-negative-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
              </div>
              <p className="text-neutral-600">
                Are you sure you want to delete this item? This action cannot be undone.
              </p>
            </div>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="ghost" onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => setIsOpen(false)}
              className="bg-negative-500 hover:bg-negative-600 active:bg-negative-700"
            >
              Delete
            </Button>
          </Modal.Footer>
        </Modal>
      </>
    );
  },
};

export const WithoutCloseButton: Story = {
  render: () => {
    const [isOpen, setIsOpen] = React.useState(false);

    return (
      <>
        <Button onClick={() => setIsOpen(true)}>Open Modal</Button>
        <Modal
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          showCloseButton={false}
        >
          <Modal.Header>No Close Button</Modal.Header>
          <Modal.Body>
            <p className="text-neutral-600">
              This modal doesn't have a close button. Use the buttons below or press
              Escape to close.
            </p>
          </Modal.Body>
          <Modal.Footer>
            <Button onClick={() => setIsOpen(false)}>Got it</Button>
          </Modal.Footer>
        </Modal>
      </>
    );
  },
};

export const PreventCloseOnOverlay: Story = {
  render: () => {
    const [isOpen, setIsOpen] = React.useState(false);

    return (
      <>
        <Button onClick={() => setIsOpen(true)}>Open Modal</Button>
        <Modal
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          closeOnOverlayClick={false}
        >
          <Modal.Header>Click Outside Disabled</Modal.Header>
          <Modal.Body>
            <p className="text-neutral-600">
              Clicking outside this modal won't close it. You must use the close
              button or press Escape.
            </p>
          </Modal.Body>
          <Modal.Footer>
            <Button onClick={() => setIsOpen(false)}>Close</Button>
          </Modal.Footer>
        </Modal>
      </>
    );
  },
};

export const LongContent: Story = {
  render: () => {
    const [isOpen, setIsOpen] = React.useState(false);

    return (
      <>
        <Button onClick={() => setIsOpen(true)}>Open Long Modal</Button>
        <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} size="md">
          <Modal.Header>Terms and Conditions</Modal.Header>
          <Modal.Body>
            <div className="space-y-4 text-neutral-600">
              {Array.from({ length: 10 }).map((_, i) => (
                <p key={i}>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
                  eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
                  ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
                  aliquip ex ea commodo consequat. Duis aute irure dolor in
                  reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
                  pariatur.
                </p>
              ))}
            </div>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="ghost" onClick={() => setIsOpen(false)}>
              Decline
            </Button>
            <Button onClick={() => setIsOpen(false)}>Accept</Button>
          </Modal.Footer>
        </Modal>
      </>
    );
  },
};

export const TopPositioned: Story = {
  render: () => {
    const [isOpen, setIsOpen] = React.useState(false);

    return (
      <>
        <Button onClick={() => setIsOpen(true)}>Open Top Modal</Button>
        <Modal
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          centered={false}
        >
          <Modal.Header>Top Positioned</Modal.Header>
          <Modal.Body>
            <p className="text-neutral-600">
              This modal appears at the top of the screen instead of being centered.
              Useful for notifications or quick actions.
            </p>
          </Modal.Body>
          <Modal.Footer>
            <Button onClick={() => setIsOpen(false)}>Close</Button>
          </Modal.Footer>
        </Modal>
      </>
    );
  },
};

export const CustomStyling: Story = {
  render: () => {
    const [isOpen, setIsOpen] = React.useState(false);

    return (
      <>
        <Button onClick={() => setIsOpen(true)}>Open Styled Modal</Button>
        <Modal
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          className="bg-gradient-to-br from-brand-50 to-white border-2 border-brand-200"
          overlayClassName="bg-brand-900/30"
        >
          <Modal.Header className="border-brand-200">
            <span className="text-brand-600">Custom Styled Modal</span>
          </Modal.Header>
          <Modal.Body>
            <p className="text-neutral-600">
              This modal has custom styling applied through className props.
              You can customize the modal container and overlay separately.
            </p>
          </Modal.Body>
          <Modal.Footer className="border-brand-200">
            <Button onClick={() => setIsOpen(false)}>Close</Button>
          </Modal.Footer>
        </Modal>
      </>
    );
  },
};

export const SuccessModal: Story = {
  render: () => {
    const [isOpen, setIsOpen] = React.useState(false);

    return (
      <>
        <Button onClick={() => setIsOpen(true)}>Complete Order</Button>
        <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} size="sm">
          <Modal.Body>
            <div className="flex flex-col items-center text-center py-6">
              <div className="w-20 h-20 rounded-full bg-positive-100 flex items-center justify-center mb-4">
                <svg
                  className="w-10 h-10 text-positive-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-2">
                Order Confirmed!
              </h3>
              <p className="text-neutral-600 mb-4">
                Your order has been placed successfully. You will receive a
                confirmation email shortly.
              </p>
              <p className="text-sm text-neutral-500">
                Order #12345678
              </p>
            </div>
          </Modal.Body>
          <Modal.Footer className="justify-center border-t-0">
            <Button onClick={() => setIsOpen(false)} fullWidth>
              Continue Shopping
            </Button>
          </Modal.Footer>
        </Modal>
      </>
    );
  },
};
