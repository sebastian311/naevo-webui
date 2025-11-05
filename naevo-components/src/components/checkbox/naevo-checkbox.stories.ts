import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import './naevo-checkbox.js';

const meta: Meta = {
  title: 'Components/Checkbox',
  component: 'naevo-checkbox',
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => html`
    <naevo-checkbox label="Accept terms and conditions"></naevo-checkbox>
  `
};

export const Checked: Story = {
  render: () => html`
    <naevo-checkbox label="I'm checked" checked></naevo-checkbox>
  `
};

export const Indeterminate: Story = {
  render: () => html`
    <naevo-checkbox label="Indeterminate state" indeterminate></naevo-checkbox>
  `
};

export const Disabled: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 1rem;">
      <naevo-checkbox label="Disabled unchecked" disabled></naevo-checkbox>
      <naevo-checkbox label="Disabled checked" checked disabled></naevo-checkbox>
      <naevo-checkbox label="Disabled indeterminate" indeterminate disabled></naevo-checkbox>
    </div>
  `
};

export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 1rem;">
      <naevo-checkbox size="xs" label="Extra Small"></naevo-checkbox>
      <naevo-checkbox size="sm" label="Small"></naevo-checkbox>
      <naevo-checkbox size="md" label="Medium" checked></naevo-checkbox>
      <naevo-checkbox size="lg" label="Large"></naevo-checkbox>
      <naevo-checkbox size="xl" label="Extra Large"></naevo-checkbox>
    </div>
  `
};

export const WithSlot: Story = {
  render: () => html`
    <naevo-checkbox checked>
      I agree to the <a href="#" style="color: var(--naevo-color-azure)">terms and conditions</a>
    </naevo-checkbox>
  `
};

export const Group: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 0.5rem;">
      <naevo-checkbox label="Option 1" checked></naevo-checkbox>
      <naevo-checkbox label="Option 2"></naevo-checkbox>
      <naevo-checkbox label="Option 3" checked></naevo-checkbox>
      <naevo-checkbox label="Option 4"></naevo-checkbox>
    </div>
  `
};
