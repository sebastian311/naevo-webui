import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import './naevo-carousel.js';

const meta: Meta = {
  title: 'Components/Carousel',
  component: 'naevo-carousel',
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj;

const slideStyle = `
  display: flex;
  align-items: center;
  justify-content: center;
  height: 300px;
  font-size: 2rem;
  font-weight: bold;
  color: white;
  border-radius: var(--naevo-radius-lg);
`;

export const Default: Story = {
  render: () => html`
    <naevo-carousel>
      <div style="${slideStyle} background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
        Slide 1
      </div>
      <div style="${slideStyle} background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);">
        Slide 2
      </div>
      <div style="${slideStyle} background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);">
        Slide 3
      </div>
    </naevo-carousel>
  `
};

export const WithAutoplay: Story = {
  render: () => html`
    <naevo-carousel autoplay interval="3000">
      <div style="${slideStyle} background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);">
        Auto Slide 1
      </div>
      <div style="${slideStyle} background: linear-gradient(135deg, #30cfd0 0%, #330867 100%);">
        Auto Slide 2
      </div>
      <div style="${slideStyle} background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);">
        Auto Slide 3
      </div>
    </naevo-carousel>
  `
};

export const WithoutControls: Story = {
  render: () => html`
    <naevo-carousel show-controls="false">
      <div style="${slideStyle} background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
        Slide 1
      </div>
      <div style="${slideStyle} background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);">
        Slide 2
      </div>
      <div style="${slideStyle} background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);">
        Slide 3
      </div>
    </naevo-carousel>
  `
};

export const WithoutIndicators: Story = {
  render: () => html`
    <naevo-carousel show-indicators="false">
      <div style="${slideStyle} background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
        Slide 1
      </div>
      <div style="${slideStyle} background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);">
        Slide 2
      </div>
      <div style="${slideStyle} background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);">
        Slide 3
      </div>
    </naevo-carousel>
  `
};

export const ProductShowcase: Story = {
  render: () => html`
    <naevo-carousel autoplay interval="4000">
      <div style="padding: 2rem; background: var(--naevo-bg-secondary); border-radius: var(--naevo-radius-lg);">
        <h2 style="color: var(--naevo-color-azure); margin: 0 0 1rem 0;">Product 1</h2>
        <p style="margin: 0;">This is a detailed description of product 1.</p>
        <p style="margin: 1rem 0 0 0; font-size: 2rem; color: var(--naevo-color-azure);">$99.99</p>
      </div>
      <div style="padding: 2rem; background: var(--naevo-bg-secondary); border-radius: var(--naevo-radius-lg);">
        <h2 style="color: var(--naevo-color-azure); margin: 0 0 1rem 0;">Product 2</h2>
        <p style="margin: 0;">This is a detailed description of product 2.</p>
        <p style="margin: 1rem 0 0 0; font-size: 2rem; color: var(--naevo-color-azure);">$149.99</p>
      </div>
      <div style="padding: 2rem; background: var(--naevo-bg-secondary); border-radius: var(--naevo-radius-lg);">
        <h2 style="color: var(--naevo-color-azure); margin: 0 0 1rem 0;">Product 3</h2>
        <p style="margin: 0;">This is a detailed description of product 3.</p>
        <p style="margin: 1rem 0 0 0; font-size: 2rem; color: var(--naevo-color-azure);">$199.99</p>
      </div>
    </naevo-carousel>
  `
};
