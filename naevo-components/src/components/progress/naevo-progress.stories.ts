import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import './naevo-progress.js';

const meta: Meta = {
  title: 'Components/Progress',
  component: 'naevo-progress',
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => html`<naevo-progress value="50"></naevo-progress>`
};

export const WithLabel: Story = {
  render: () => html`<naevo-progress value="75" label="Upload Progress" show-value></naevo-progress>`
};

export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 1rem;">
      <naevo-progress size="xs" value="50" label="Extra Small"></naevo-progress>
      <naevo-progress size="sm" value="50" label="Small"></naevo-progress>
      <naevo-progress size="md" value="50" label="Medium"></naevo-progress>
      <naevo-progress size="lg" value="50" label="Large" show-value></naevo-progress>
      <naevo-progress size="xl" value="50" label="Extra Large" show-value></naevo-progress>
    </div>
  `
};

export const Status: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 1rem;">
      <naevo-progress value="100" label="Success" status="success" show-value></naevo-progress>
      <naevo-progress value="60" label="Warning" status="warning" show-value></naevo-progress>
      <naevo-progress value="30" label="Error" status="error" show-value></naevo-progress>
      <naevo-progress value="45" label="Info" status="info" show-value></naevo-progress>
    </div>
  `
};

export const Indeterminate: Story = {
  render: () => html`
    <naevo-progress indeterminate label="Loading..."></naevo-progress>
  `
};

export const MultipleValues: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 1rem;">
      <naevo-progress value="0" label="0%" show-value></naevo-progress>
      <naevo-progress value="25" label="25%" show-value></naevo-progress>
      <naevo-progress value="50" label="50%" show-value></naevo-progress>
      <naevo-progress value="75" label="75%" show-value></naevo-progress>
      <naevo-progress value="100" label="100%" show-value status="success"></naevo-progress>
    </div>
  `
};
