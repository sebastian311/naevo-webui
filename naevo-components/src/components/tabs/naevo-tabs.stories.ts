import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import './naevo-tabs.js';

const meta: Meta = {
  title: 'Components/Tabs',
  component: 'naevo-tabs',
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => html`
    <naevo-tabs>
      <naevo-tab-panel label="Tab 1" value="tab1">
        <h3>Content for Tab 1</h3>
        <p>This is the content of the first tab.</p>
      </naevo-tab-panel>
      <naevo-tab-panel label="Tab 2" value="tab2">
        <h3>Content for Tab 2</h3>
        <p>This is the content of the second tab.</p>
      </naevo-tab-panel>
      <naevo-tab-panel label="Tab 3" value="tab3">
        <h3>Content for Tab 3</h3>
        <p>This is the content of the third tab.</p>
      </naevo-tab-panel>
    </naevo-tabs>
  `
};

export const WithDefaultActive: Story = {
  render: () => html`
    <naevo-tabs active-tab="tab2">
      <naevo-tab-panel label="Overview" value="tab1">
        <p>Overview content</p>
      </naevo-tab-panel>
      <naevo-tab-panel label="Details" value="tab2">
        <p>Details content (active by default)</p>
      </naevo-tab-panel>
      <naevo-tab-panel label="Settings" value="tab3">
        <p>Settings content</p>
      </naevo-tab-panel>
    </naevo-tabs>
  `
};

export const WithDisabledTab: Story = {
  render: () => html`
    <naevo-tabs>
      <naevo-tab-panel label="Active Tab" value="tab1">
        <p>This tab is active and clickable.</p>
      </naevo-tab-panel>
      <naevo-tab-panel label="Disabled Tab" value="tab2" disabled>
        <p>This tab is disabled.</p>
      </naevo-tab-panel>
      <naevo-tab-panel label="Another Active Tab" value="tab3">
        <p>This tab is also active and clickable.</p>
      </naevo-tab-panel>
    </naevo-tabs>
  `
};

export const ManyTabs: Story = {
  render: () => html`
    <naevo-tabs>
      <naevo-tab-panel label="Home" value="home">
        <p>Home content</p>
      </naevo-tab-panel>
      <naevo-tab-panel label="Products" value="products">
        <p>Products content</p>
      </naevo-tab-panel>
      <naevo-tab-panel label="Services" value="services">
        <p>Services content</p>
      </naevo-tab-panel>
      <naevo-tab-panel label="About" value="about">
        <p>About content</p>
      </naevo-tab-panel>
      <naevo-tab-panel label="Contact" value="contact">
        <p>Contact content</p>
      </naevo-tab-panel>
      <naevo-tab-panel label="Blog" value="blog">
        <p>Blog content</p>
      </naevo-tab-panel>
    </naevo-tabs>
  `
};
