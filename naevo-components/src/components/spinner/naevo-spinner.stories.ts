import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import './naevo-spinner.js';

const meta: Meta = {
  title: 'Components/Spinner',
  component: 'naevo-spinner',
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => html`<naevo-spinner></naevo-spinner>`
};

export const WithLabel: Story = {
  render: () => html`<naevo-spinner label="Loading..."></naevo-spinner>`
};

export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; gap: 2rem; align-items: center;">
      <naevo-spinner size="xs"></naevo-spinner>
      <naevo-spinner size="sm"></naevo-spinner>
      <naevo-spinner size="md"></naevo-spinner>
      <naevo-spinner size="lg"></naevo-spinner>
      <naevo-spinner size="xl"></naevo-spinner>
    </div>
  `
};
