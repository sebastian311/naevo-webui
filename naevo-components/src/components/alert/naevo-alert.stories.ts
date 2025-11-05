import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import './naevo-alert.js';

const meta: Meta = {
  title: 'Components/Alert',
  component: 'naevo-alert',
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj;

export const Info: Story = {
  render: () => html`
    <naevo-alert status="info" title="Information">
      This is an informational message.
    </naevo-alert>
  `
};

export const Success: Story = {
  render: () => html`
    <naevo-alert status="success" title="Success">
      Your changes have been saved successfully.
    </naevo-alert>
  `
};

export const Warning: Story = {
  render: () => html`
    <naevo-alert status="warning" title="Warning">
      Please review your input before proceeding.
    </naevo-alert>
  `
};

export const Error: Story = {
  render: () => html`
    <naevo-alert status="error" title="Error">
      An error occurred while processing your request.
    </naevo-alert>
  `
};

export const Closable: Story = {
  render: () => html`
    <naevo-alert status="info" title="Closable Alert" closable>
      This alert can be closed by clicking the × button.
    </naevo-alert>
  `
};

export const WithoutTitle: Story = {
  render: () => html`
    <naevo-alert status="info">
      This is a simple alert without a title.
    </naevo-alert>
  `
};

export const AllVariants: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 1rem;">
      <naevo-alert status="info" title="Information" closable>
        This is an informational alert with detailed message content.
      </naevo-alert>

      <naevo-alert status="success" title="Success" closable>
        Operation completed successfully! All changes have been saved.
      </naevo-alert>

      <naevo-alert status="warning" title="Warning" closable>
        Please be careful. This action requires your attention.
      </naevo-alert>

      <naevo-alert status="error" title="Error" closable>
        Something went wrong. Please try again or contact support.
      </naevo-alert>
    </div>
  `
};

export const WithCustomIcon: Story = {
  render: () => html`
    <naevo-alert status="success" title="Custom Icon">
      <span slot="icon">🎉</span>
      Congratulations! You've unlocked a new achievement.
    </naevo-alert>
  `
};
