import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import './naevo-select.js';

const meta: Meta = {
  title: 'Components/Select',
  component: 'naevo-select',
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => html`
    <naevo-select label="Choose an option">
      <option value="">Select...</option>
      <option value="1">Option 1</option>
      <option value="2">Option 2</option>
      <option value="3">Option 3</option>
    </naevo-select>
  `
};

export const WithValue: Story = {
  render: () => html`
    <naevo-select label="Favorite color" value="blue">
      <option value="">Select...</option>
      <option value="red">Red</option>
      <option value="blue">Blue</option>
      <option value="green">Green</option>
    </naevo-select>
  `
};

export const Required: Story = {
  render: () => html`
    <naevo-select label="Country" required helper-text="Please select your country">
      <option value="">Select...</option>
      <option value="us">United States</option>
      <option value="uk">United Kingdom</option>
      <option value="ca">Canada</option>
    </naevo-select>
  `
};

export const Disabled: Story = {
  render: () => html`
    <naevo-select label="Disabled select" disabled>
      <option value="">Select...</option>
      <option value="1">Option 1</option>
      <option value="2">Option 2</option>
    </naevo-select>
  `
};

export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 1rem;">
      <naevo-select size="xs" label="Extra Small">
        <option value="">Select...</option>
        <option value="1">Option 1</option>
      </naevo-select>

      <naevo-select size="sm" label="Small">
        <option value="">Select...</option>
        <option value="1">Option 1</option>
      </naevo-select>

      <naevo-select size="md" label="Medium">
        <option value="">Select...</option>
        <option value="1">Option 1</option>
      </naevo-select>

      <naevo-select size="lg" label="Large">
        <option value="">Select...</option>
        <option value="1">Option 1</option>
      </naevo-select>

      <naevo-select size="xl" label="Extra Large">
        <option value="">Select...</option>
        <option value="1">Option 1</option>
      </naevo-select>
    </div>
  `
};

export const WithGroups: Story = {
  render: () => html`
    <naevo-select label="Choose a framework">
      <option value="">Select...</option>
      <optgroup label="Frontend">
        <option value="react">React</option>
        <option value="vue">Vue</option>
        <option value="angular">Angular</option>
      </optgroup>
      <optgroup label="Backend">
        <option value="express">Express</option>
        <option value="fastify">Fastify</option>
        <option value="koa">Koa</option>
      </optgroup>
    </naevo-select>
  `
};
