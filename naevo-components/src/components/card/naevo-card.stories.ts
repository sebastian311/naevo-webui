import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import './naevo-card.js';
import '../button/naevo-button.js';

const meta: Meta = {
  title: 'Components/Card',
  component: 'naevo-card',
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => html`
    <naevo-card>
      <div slot="header">Card Title</div>
      <p>This is the card content. You can put any content here.</p>
    </naevo-card>
  `
};

export const WithFooter: Story = {
  render: () => html`
    <naevo-card>
      <div slot="header">Card with Footer</div>
      <p>This card has a footer section with actions.</p>
      <div slot="footer" style="display: flex; gap: 0.5rem; justify-content: flex-end;">
        <naevo-button variant="ghost" size="sm">Cancel</naevo-button>
        <naevo-button size="sm">Save</naevo-button>
      </div>
    </naevo-card>
  `
};

export const Elevations: Story = {
  render: () => html`
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem;">
      <naevo-card>
        <div slot="header">No Elevation</div>
        <p>Default card</p>
      </naevo-card>

      <naevo-card elevation="sm">
        <div slot="header">Small</div>
        <p>Small shadow</p>
      </naevo-card>

      <naevo-card elevation="md">
        <div slot="header">Medium</div>
        <p>Medium shadow</p>
      </naevo-card>

      <naevo-card elevation="lg">
        <div slot="header">Large</div>
        <p>Large shadow</p>
      </naevo-card>

      <naevo-card elevation="xl">
        <div slot="header">Extra Large</div>
        <p>Extra large shadow</p>
      </naevo-card>
    </div>
  `
};

export const Hoverable: Story = {
  render: () => html`
    <naevo-card hoverable elevation="md">
      <div slot="header">Hover Me</div>
      <p>This card has a hover effect. Hover over it to see the animation.</p>
    </naevo-card>
  `
};

export const Clickable: Story = {
  render: () => html`
    <naevo-card clickable hoverable elevation="md">
      <div slot="header">Clickable Card</div>
      <p>This card is clickable and will emit a click event.</p>
    </naevo-card>
  `
};

export const Padding: Story = {
  render: () => html`
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem;">
      <naevo-card padded="none">
        <div slot="header">No Padding</div>
        <p style="padding: var(--naevo-spacing-md)">Content with no default padding</p>
      </naevo-card>

      <naevo-card padded="sm">
        <div slot="header">Small</div>
        <p>Small padding</p>
      </naevo-card>

      <naevo-card padded="md">
        <div slot="header">Medium</div>
        <p>Medium padding</p>
      </naevo-card>

      <naevo-card padded="lg">
        <div slot="header">Large</div>
        <p>Large padding (default)</p>
      </naevo-card>

      <naevo-card padded="xl">
        <div slot="header">Extra Large</div>
        <p>Extra large padding</p>
      </naevo-card>
    </div>
  `
};

export const ComplexCard: Story = {
  render: () => html`
    <naevo-card elevation="md" style="max-width: 400px;">
      <div slot="header">
        <h3 style="margin: 0;">Product Name</h3>
        <p style="margin: 0.5rem 0 0 0; color: var(--naevo-text-secondary); font-size: var(--naevo-font-size-sm);">
          Category
        </p>
      </div>
      <div>
        <p style="margin: 0 0 1rem 0;">
          This is a detailed description of the product. It includes multiple lines of text and
          provides comprehensive information.
        </p>
        <div style="display: flex; gap: 1rem; margin-top: 1rem;">
          <div style="flex: 1;">
            <div style="color: var(--naevo-text-secondary); font-size: var(--naevo-font-size-sm);">
              Price
            </div>
            <div style="font-size: var(--naevo-font-size-xl); font-weight: var(--naevo-font-weight-bold); color: var(--naevo-color-azure);">
              $99.99
            </div>
          </div>
          <div style="flex: 1;">
            <div style="color: var(--naevo-text-secondary); font-size: var(--naevo-font-size-sm);">
              Stock
            </div>
            <div style="font-size: var(--naevo-font-size-xl); font-weight: var(--naevo-font-weight-bold); color: var(--naevo-color-success);">
              In Stock
            </div>
          </div>
        </div>
      </div>
      <div slot="footer" style="display: flex; gap: 0.5rem;">
        <naevo-button variant="outline" full-width>Add to Wishlist</naevo-button>
        <naevo-button full-width>Add to Cart</naevo-button>
      </div>
    </naevo-card>
  `
};
