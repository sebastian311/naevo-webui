import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import './naevo-button.js';

const meta: Meta = {
  title: 'Components/Button',
  component: 'naevo-button',
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'outline', 'ghost', 'link']
    },
    size: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl']
    },
    disabled: {
      control: 'boolean'
    },
    loading: {
      control: 'boolean'
    },
    fullWidth: {
      control: 'boolean'
    }
  }
};

export default meta;
type Story = StoryObj;

export const Primary: Story = {
  args: {
    variant: 'primary',
    size: 'md'
  },
  render: (args) => html`
    <naevo-button
      variant=${args.variant}
      size=${args.size}
      ?disabled=${args.disabled}
      ?loading=${args.loading}
      ?full-width=${args.fullWidth}
    >
      Button
    </naevo-button>
  `
};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    size: 'md'
  },
  render: (args) => html`
    <naevo-button variant=${args.variant} size=${args.size}>
      Button
    </naevo-button>
  `
};

export const Outline: Story = {
  args: {
    variant: 'outline',
    size: 'md'
  },
  render: (args) => html`
    <naevo-button variant=${args.variant} size=${args.size}>
      Button
    </naevo-button>
  `
};

export const Ghost: Story = {
  args: {
    variant: 'ghost',
    size: 'md'
  },
  render: (args) => html`
    <naevo-button variant=${args.variant} size=${args.size}>
      Button
    </naevo-button>
  `
};

export const Link: Story = {
  args: {
    variant: 'link',
    size: 'md'
  },
  render: (args) => html`
    <naevo-button variant=${args.variant} size=${args.size}>
      Button
    </naevo-button>
  `
};

export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; gap: 1rem; align-items: center;">
      <naevo-button size="xs">Extra Small</naevo-button>
      <naevo-button size="sm">Small</naevo-button>
      <naevo-button size="md">Medium</naevo-button>
      <naevo-button size="lg">Large</naevo-button>
      <naevo-button size="xl">Extra Large</naevo-button>
    </div>
  `
};

export const Variants: Story = {
  render: () => html`
    <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
      <naevo-button variant="primary">Primary</naevo-button>
      <naevo-button variant="secondary">Secondary</naevo-button>
      <naevo-button variant="outline">Outline</naevo-button>
      <naevo-button variant="ghost">Ghost</naevo-button>
      <naevo-button variant="link">Link</naevo-button>
    </div>
  `
};

export const States: Story = {
  render: () => html`
    <div style="display: flex; gap: 1rem; flex-direction: column; align-items: flex-start;">
      <naevo-button>Normal</naevo-button>
      <naevo-button disabled>Disabled</naevo-button>
      <naevo-button loading>Loading</naevo-button>
    </div>
  `
};

export const FullWidth: Story = {
  render: () => html`
    <naevo-button full-width>Full Width Button</naevo-button>
  `
};

export const WithIcons: Story = {
  render: () => html`
    <div style="display: flex; gap: 1rem;">
      <naevo-button>
        <span slot="icon">🔥</span>
        With Icon
      </naevo-button>
      <naevo-button>
        Icon After
        <span slot="icon-after">→</span>
      </naevo-button>
      <naevo-button>
        <span slot="icon">←</span>
        Both Icons
        <span slot="icon-after">→</span>
      </naevo-button>
    </div>
  `
};
