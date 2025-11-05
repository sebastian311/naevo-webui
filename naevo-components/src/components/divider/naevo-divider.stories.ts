import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import './naevo-divider.js';

const meta: Meta = {
  title: 'Components/Divider',
  component: 'naevo-divider',
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => html`
    <div>
      <p>Content above the divider</p>
      <naevo-divider></naevo-divider>
      <p>Content below the divider</p>
    </div>
  `
};

export const WithText: Story = {
  render: () => html`
    <div>
      <p>Section 1</p>
      <naevo-divider>OR</naevo-divider>
      <p>Section 2</p>
    </div>
  `
};

export const Dashed: Story = {
  render: () => html`
    <div>
      <p>Content above</p>
      <naevo-divider dashed></naevo-divider>
      <p>Content below</p>
    </div>
  `
};

export const Dotted: Story = {
  render: () => html`
    <div>
      <p>Content above</p>
      <naevo-divider dotted></naevo-divider>
      <p>Content below</p>
    </div>
  `
};

export const Vertical: Story = {
  render: () => html`
    <div style="display: flex; align-items: center; height: 100px;">
      <span>Left</span>
      <naevo-divider orientation="vertical"></naevo-divider>
      <span>Middle</span>
      <naevo-divider orientation="vertical"></naevo-divider>
      <span>Right</span>
    </div>
  `
};
