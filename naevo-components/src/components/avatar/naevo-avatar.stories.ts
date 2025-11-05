import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import './naevo-avatar.js';

const meta: Meta = {
  title: 'Components/Avatar',
  component: 'naevo-avatar',
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj;

export const WithInitials: Story = {
  render: () => html`<naevo-avatar alt="John Doe"></naevo-avatar>`
};

export const WithCustomInitials: Story = {
  render: () => html`<naevo-avatar initials="AB"></naevo-avatar>`
};

export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; gap: 1rem; align-items: center;">
      <naevo-avatar size="xs" alt="User"></naevo-avatar>
      <naevo-avatar size="sm" alt="User"></naevo-avatar>
      <naevo-avatar size="md" alt="User"></naevo-avatar>
      <naevo-avatar size="lg" alt="User"></naevo-avatar>
      <naevo-avatar size="xl" alt="User"></naevo-avatar>
    </div>
  `
};

export const Shapes: Story = {
  render: () => html`
    <div style="display: flex; gap: 1rem; align-items: center;">
      <naevo-avatar shape="circle" alt="Circle" size="lg"></naevo-avatar>
      <naevo-avatar shape="rounded" alt="Rounded" size="lg"></naevo-avatar>
      <naevo-avatar shape="square" alt="Square" size="lg"></naevo-avatar>
    </div>
  `
};

export const WithIcon: Story = {
  render: () => html`
    <naevo-avatar size="lg">
      <span style="font-size: 1.5rem;">👤</span>
    </naevo-avatar>
  `
};

export const Group: Story = {
  render: () => html`
    <div style="display: flex; margin-left: 1rem;">
      <naevo-avatar
        alt="User 1"
        size="lg"
        style="margin-left: -1rem; border: 2px solid var(--naevo-bg-primary)"
      ></naevo-avatar>
      <naevo-avatar
        alt="User 2"
        size="lg"
        style="margin-left: -1rem; border: 2px solid var(--naevo-bg-primary); --naevo-color-azure: #764ba2;"
      ></naevo-avatar>
      <naevo-avatar
        alt="User 3"
        size="lg"
        style="margin-left: -1rem; border: 2px solid var(--naevo-bg-primary); --naevo-color-azure: #f5576c;"
      ></naevo-avatar>
      <naevo-avatar
        initials="+5"
        size="lg"
        style="margin-left: -1rem; border: 2px solid var(--naevo-bg-primary); --naevo-color-azure: var(--naevo-color-gray-600);"
      ></naevo-avatar>
    </div>
  `
};
