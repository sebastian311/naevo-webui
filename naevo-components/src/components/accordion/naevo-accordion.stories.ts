import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import './naevo-accordion.js';

const meta: Meta = {
  title: 'Components/Accordion',
  component: 'naevo-accordion',
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => html`
    <naevo-accordion>
      <naevo-accordion-item header="Section 1">
        <p>This is the content of section 1. It can contain any HTML content.</p>
      </naevo-accordion-item>
      <naevo-accordion-item header="Section 2">
        <p>This is the content of section 2 with more detailed information.</p>
      </naevo-accordion-item>
      <naevo-accordion-item header="Section 3">
        <p>This is the content of section 3.</p>
      </naevo-accordion-item>
    </naevo-accordion>
  `
};

export const WithOpenItem: Story = {
  render: () => html`
    <naevo-accordion>
      <naevo-accordion-item header="Section 1" open>
        <p>This section is open by default.</p>
      </naevo-accordion-item>
      <naevo-accordion-item header="Section 2">
        <p>This section is closed by default.</p>
      </naevo-accordion-item>
    </naevo-accordion>
  `
};

export const WithDisabledItem: Story = {
  render: () => html`
    <naevo-accordion>
      <naevo-accordion-item header="Active Section">
        <p>This section can be toggled.</p>
      </naevo-accordion-item>
      <naevo-accordion-item header="Disabled Section" disabled>
        <p>This section is disabled and cannot be toggled.</p>
      </naevo-accordion-item>
    </naevo-accordion>
  `
};

export const WithCustomHeader: Story = {
  render: () => html`
    <naevo-accordion>
      <naevo-accordion-item>
        <div slot="header" style="display: flex; align-items: center; gap: 0.5rem;">
          <span style="font-size: 1.5rem;">📄</span>
          <span>Document Section</span>
        </div>
        <p>Content with a custom header including an icon.</p>
      </naevo-accordion-item>
      <naevo-accordion-item>
        <div slot="header" style="display: flex; align-items: center; gap: 0.5rem;">
          <span style="font-size: 1.5rem;">⚙️</span>
          <span>Settings Section</span>
        </div>
        <p>Content for settings.</p>
      </naevo-accordion-item>
    </naevo-accordion>
  `
};

export const FAQ: Story = {
  render: () => html`
    <naevo-accordion>
      <naevo-accordion-item header="What is Naevo?">
        <p>
          Naevo is a comprehensive web component library inspired by Azure design principles,
          providing elegant and accessible UI components.
        </p>
      </naevo-accordion-item>
      <naevo-accordion-item header="How do I install it?">
        <p>You can install Naevo via npm:</p>
        <pre><code>npm install @naevo/components</code></pre>
      </naevo-accordion-item>
      <naevo-accordion-item header="Is it free to use?">
        <p>Yes, Naevo is open source and free to use under the MIT license.</p>
      </naevo-accordion-item>
      <naevo-accordion-item header="Does it support dark mode?">
        <p>
          Yes! All components support both light and dark themes out of the box. Simply add
          data-theme="dark" to your body element.
        </p>
      </naevo-accordion-item>
    </naevo-accordion>
  `
};
