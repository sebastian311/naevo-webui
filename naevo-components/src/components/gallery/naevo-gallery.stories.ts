import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import './naevo-gallery.js';

const meta: Meta = {
  title: 'Components/Gallery',
  component: 'naevo-gallery',
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj;

const createPlaceholder = (text: string, color: string) => html`
  <div
    style="
    width: 100%;
    aspect-ratio: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    background: ${color};
    color: white;
    font-size: 1.5rem;
    font-weight: bold;
  "
  >
    ${text}
  </div>
`;

export const Default: Story = {
  render: () => html`
    <naevo-gallery>
      ${createPlaceholder('1', '#667eea')} ${createPlaceholder('2', '#764ba2')}
      ${createPlaceholder('3', '#f093fb')} ${createPlaceholder('4', '#f5576c')}
      ${createPlaceholder('5', '#4facfe')} ${createPlaceholder('6', '#00f2fe')}
    </naevo-gallery>
  `
};

export const TwoColumns: Story = {
  render: () => html`
    <naevo-gallery columns="2">
      ${createPlaceholder('1', '#667eea')} ${createPlaceholder('2', '#764ba2')}
      ${createPlaceholder('3', '#f093fb')} ${createPlaceholder('4', '#f5576c')}
    </naevo-gallery>
  `
};

export const FourColumns: Story = {
  render: () => html`
    <naevo-gallery columns="4">
      ${createPlaceholder('1', '#667eea')} ${createPlaceholder('2', '#764ba2')}
      ${createPlaceholder('3', '#f093fb')} ${createPlaceholder('4', '#f5576c')}
      ${createPlaceholder('5', '#4facfe')} ${createPlaceholder('6', '#00f2fe')}
      ${createPlaceholder('7', '#fa709a')} ${createPlaceholder('8', '#fee140')}
    </naevo-gallery>
  `
};

export const CustomGap: Story = {
  render: () => html`
    <naevo-gallery columns="3" gap="2rem">
      ${createPlaceholder('1', '#667eea')} ${createPlaceholder('2', '#764ba2')}
      ${createPlaceholder('3', '#f093fb')} ${createPlaceholder('4', '#f5576c')}
      ${createPlaceholder('5', '#4facfe')} ${createPlaceholder('6', '#00f2fe')}
    </naevo-gallery>
  `
};

export const ManyItems: Story = {
  render: () => html`
    <naevo-gallery columns="4">
      ${Array.from({ length: 12 }, (_, i) => {
        const colors = ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe', '#00f2fe'];
        return createPlaceholder(`${i + 1}`, colors[i % colors.length]);
      })}
    </naevo-gallery>
  `
};
