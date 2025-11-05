import { html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { NaevoElement } from '../../utils/base-component.js';
import { componentBaseStyles } from '../../styles/component-base.js';

/**
 * @tag naevo-accordion
 * @summary An accordion component for collapsible content sections
 *
 * @slot - Default slot for accordion items
 */
@customElement('naevo-accordion')
export class NaevoAccordion extends NaevoElement {
  static styles = [
    componentBaseStyles,
    css`
      :host {
        display: block;
        border: 1px solid var(--naevo-border-color);
        border-radius: var(--naevo-radius-md);
        overflow: hidden;
      }
    `
  ];

  @property({ type: Boolean, reflect: true }) multiple = false;

  render() {
    return html`<slot></slot>`;
  }
}

/**
 * @tag naevo-accordion-item
 * @summary An accordion item component
 *
 * @slot - Default slot for content
 * @slot header - Slot for header content
 *
 * @event naevo-toggle - Emitted when the item is toggled
 */
@customElement('naevo-accordion-item')
export class NaevoAccordionItem extends NaevoElement {
  static styles = [
    componentBaseStyles,
    css`
      :host {
        display: block;
        border-bottom: 1px solid var(--naevo-border-color);
      }

      :host(:last-child) {
        border-bottom: none;
      }

      .header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: var(--naevo-spacing-md) var(--naevo-spacing-lg);
        cursor: pointer;
        user-select: none;
        background-color: var(--naevo-bg-primary);
        transition: background-color var(--naevo-transition-fast);
      }

      .header:hover {
        background-color: var(--naevo-bg-hover);
      }

      .header-content {
        flex: 1;
        font-weight: var(--naevo-font-weight-semibold);
      }

      .icon {
        transition: transform var(--naevo-transition-fast);
        color: var(--naevo-text-secondary);
      }

      :host([open]) .icon {
        transform: rotate(180deg);
      }

      .content {
        max-height: 0;
        overflow: hidden;
        transition: max-height var(--naevo-transition-base);
      }

      :host([open]) .content {
        max-height: 1000px;
      }

      .content-inner {
        padding: var(--naevo-spacing-lg);
        background-color: var(--naevo-bg-secondary);
      }

      :host([disabled]) .header {
        cursor: not-allowed;
        opacity: 0.6;
      }
    `
  ];

  @property({ type: Boolean, reflect: true }) open = false;
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property({ type: String }) header = '';

  private toggle() {
    if (!this.disabled) {
      this.open = !this.open;
      this.emit('naevo-toggle', { open: this.open });
    }
  }

  render() {
    return html`
      <div class="header" @click=${this.toggle}>
        <div class="header-content">
          ${this.header ? html`${this.header}` : html`<slot name="header"></slot>`}
        </div>
        <span class="icon">▼</span>
      </div>
      <div class="content">
        <div class="content-inner">
          <slot></slot>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'naevo-accordion': NaevoAccordion;
    'naevo-accordion-item': NaevoAccordionItem;
  }
}
