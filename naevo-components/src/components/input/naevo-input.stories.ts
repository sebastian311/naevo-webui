import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import './naevo-input.js';

const meta: Meta = {
  title: 'Components/Input',
  component: 'naevo-input',
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'number', 'tel', 'url']
    },
    size: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl']
    },
    disabled: {
      control: 'boolean'
    },
    readonly: {
      control: 'boolean'
    },
    required: {
      control: 'boolean'
    }
  }
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  args: {
    placeholder: 'Enter text...',
    size: 'md'
  },
  render: (args) => html`
    <naevo-input
      placeholder=${args.placeholder}
      size=${args.size}
      ?disabled=${args.disabled}
      ?readonly=${args.readonly}
      ?required=${args.required}
    ></naevo-input>
  `
};

export const WithLabel: Story = {
  render: () => html`
    <naevo-input
      label="Email"
      type="email"
      placeholder="your@email.com"
      helper-text="We'll never share your email"
    ></naevo-input>
  `
};

export const Required: Story = {
  render: () => html`
    <naevo-input
      label="Username"
      placeholder="Enter username"
      required
      helper-text="This field is required"
    ></naevo-input>
  `
};

export const WithError: Story = {
  render: () => html`
    <naevo-input
      label="Email"
      type="email"
      value="invalid-email"
      error-text="Please enter a valid email address"
    ></naevo-input>
  `
};

export const WithPrefixSuffix: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 1rem;">
      <naevo-input placeholder="Search...">
        <span slot="prefix">🔍</span>
      </naevo-input>

      <naevo-input placeholder="Enter amount" type="number">
        <span slot="prefix">$</span>
        <span slot="suffix">.00</span>
      </naevo-input>

      <naevo-input placeholder="example.com">
        <span slot="prefix">https://</span>
      </naevo-input>
    </div>
  `
};

export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 1rem;">
      <naevo-input size="xs" placeholder="Extra Small"></naevo-input>
      <naevo-input size="sm" placeholder="Small"></naevo-input>
      <naevo-input size="md" placeholder="Medium"></naevo-input>
      <naevo-input size="lg" placeholder="Large"></naevo-input>
      <naevo-input size="xl" placeholder="Extra Large"></naevo-input>
    </div>
  `
};

export const Types: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 1rem;">
      <naevo-input label="Text" type="text" placeholder="Text input"></naevo-input>
      <naevo-input label="Email" type="email" placeholder="email@example.com"></naevo-input>
      <naevo-input label="Password" type="password" placeholder="Enter password"></naevo-input>
      <naevo-input label="Number" type="number" placeholder="123"></naevo-input>
      <naevo-input label="Tel" type="tel" placeholder="555-0123"></naevo-input>
      <naevo-input label="URL" type="url" placeholder="https://example.com"></naevo-input>
    </div>
  `
};

export const States: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 1rem;">
      <naevo-input label="Normal" placeholder="Normal state"></naevo-input>
      <naevo-input label="Disabled" placeholder="Disabled state" disabled></naevo-input>
      <naevo-input label="Readonly" value="Read only value" readonly></naevo-input>
    </div>
  `
};
