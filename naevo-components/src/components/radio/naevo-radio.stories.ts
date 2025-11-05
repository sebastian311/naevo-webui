import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import './naevo-radio.js';

const meta: Meta = {
  title: 'Components/Radio',
  component: 'naevo-radio',
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => html`
    <naevo-radio name="example" value="option1" label="Option 1"></naevo-radio>
  `
};

export const Checked: Story = {
  render: () => html`
    <naevo-radio name="example" value="option1" label="Selected option" checked></naevo-radio>
  `
};

export const Disabled: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 1rem;">
      <naevo-radio name="example" value="option1" label="Disabled unchecked" disabled></naevo-radio>
      <naevo-radio name="example" value="option2" label="Disabled checked" checked disabled></naevo-radio>
    </div>
  `
};

export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 1rem;">
      <naevo-radio size="xs" name="size" value="xs" label="Extra Small"></naevo-radio>
      <naevo-radio size="sm" name="size" value="sm" label="Small"></naevo-radio>
      <naevo-radio size="md" name="size" value="md" label="Medium" checked></naevo-radio>
      <naevo-radio size="lg" name="size" value="lg" label="Large"></naevo-radio>
      <naevo-radio size="xl" name="size" value="xl" label="Extra Large"></naevo-radio>
    </div>
  `
};

export const Group: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 0.5rem;">
      <naevo-radio name="group" value="option1" label="Option 1" checked></naevo-radio>
      <naevo-radio name="group" value="option2" label="Option 2"></naevo-radio>
      <naevo-radio name="group" value="option3" label="Option 3"></naevo-radio>
      <naevo-radio name="group" value="option4" label="Option 4"></naevo-radio>
    </div>
  `
};

export const WithSlot: Story = {
  render: () => html`
    <naevo-radio name="example" value="option1" checked>
      Option with <strong style="color: var(--naevo-color-azure)">custom content</strong>
    </naevo-radio>
  `
};
