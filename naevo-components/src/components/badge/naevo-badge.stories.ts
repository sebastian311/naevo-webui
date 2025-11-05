import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import './naevo-badge.js';

const meta: Meta = {
  title: 'Components/Badge',
  component: 'naevo-badge',
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => html`<naevo-badge>Badge</naevo-badge>`
};

export const Variants: Story = {
  render: () => html`
    <div style="display: flex; gap: 1rem; align-items: center;">
      <naevo-badge>Default</naevo-badge>
      <naevo-badge variant="primary">Primary</naevo-badge>
      <naevo-badge variant="secondary">Secondary</naevo-badge>
      <naevo-badge variant="outline">Outline</naevo-badge>
    </div>
  `
};

export const Status: Story = {
  render: () => html`
    <div style="display: flex; gap: 1rem; align-items: center;">
      <naevo-badge status="success">Success</naevo-badge>
      <naevo-badge status="warning">Warning</naevo-badge>
      <naevo-badge status="error">Error</naevo-badge>
      <naevo-badge status="info">Info</naevo-badge>
    </div>
  `
};

export const WithDot: Story = {
  render: () => html`
    <div style="display: flex; gap: 1rem; align-items: center;">
      <naevo-badge status="success" dot>Success</naevo-badge>
      <naevo-badge status="warning" dot>Warning</naevo-badge>
      <naevo-badge status="error" dot>Error</naevo-badge>
      <naevo-badge status="info" dot>Info</naevo-badge>
    </div>
  `
};

export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; gap: 1rem; align-items: center;">
      <naevo-badge size="xs" variant="primary">XS</naevo-badge>
      <naevo-badge size="sm" variant="primary">SM</naevo-badge>
      <naevo-badge size="md" variant="primary">MD</naevo-badge>
      <naevo-badge size="lg" variant="primary">LG</naevo-badge>
    </div>
  `
};

export const Count: Story = {
  render: () => html`
    <div style="display: flex; gap: 1rem; align-items: center;">
      <naevo-badge variant="primary">1</naevo-badge>
      <naevo-badge variant="primary">99</naevo-badge>
      <naevo-badge variant="primary">999+</naevo-badge>
    </div>
  `
};
