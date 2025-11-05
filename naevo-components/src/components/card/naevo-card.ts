import { html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { NaevoElement } from '../../utils/base-component.js';
import { componentBaseStyles } from '../../styles/component-base.js';

/**
 * @tag naevo-card
 * @summary A card container component with header, body, and footer sections
 *
 * @slot - Default slot for card body content
 * @slot header - Slot for card header
 * @slot footer - Slot for card footer
 *
 * @cssprop --naevo-card-bg - Background color of the card
 * @cssprop --naevo-card-padding - Padding of the card
 */
@customElement('naevo-card')
export class NaevoCard extends NaevoElement {
  static styles = [
    componentBaseStyles,
    css`
      :host {
        display: block;
        background-color: var(--naevo-card-bg, var(--naevo-bg-primary));
        border: 1px solid var(--naevo-border-color);
        border-radius: var(--naevo-radius-lg);
        overflow: hidden;
        transition: all var(--naevo-transition-fast);
      }

      :host([elevation='sm']) {
        box-shadow: var(--naevo-shadow-sm);
      }

      :host([elevation='md']) {
        box-shadow: var(--naevo-shadow-md);
      }

      :host([elevation='lg']) {
        box-shadow: var(--naevo-shadow-lg);
      }

      :host([elevation='xl']) {
        box-shadow: var(--naevo-shadow-xl);
      }

      :host([hoverable]:hover) {
        transform: translateY(-2px);
        box-shadow: var(--naevo-shadow-lg);
      }

      :host([clickable]) {
        cursor: pointer;
      }

      .header {
        padding: var(--naevo-card-padding, var(--naevo-spacing-lg));
        border-bottom: 1px solid var(--naevo-border-color);
        font-weight: var(--naevo-font-weight-semibold);
        font-size: var(--naevo-font-size-lg);
      }

      .body {
        padding: var(--naevo-card-padding, var(--naevo-spacing-lg));
      }

      :host([padded='none']) .body {
        padding: 0;
      }

      :host([padded='sm']) .body {
        padding: var(--naevo-spacing-sm);
      }

      :host([padded='md']) .body {
        padding: var(--naevo-spacing-md);
      }

      :host([padded='lg']) .body {
        padding: var(--naevo-spacing-lg);
      }

      :host([padded='xl']) .body {
        padding: var(--naevo-spacing-xl);
      }

      .footer {
        padding: var(--naevo-card-padding, var(--naevo-spacing-lg));
        border-top: 1px solid var(--naevo-border-color);
        background-color: var(--naevo-bg-secondary);
      }

      .header:empty,
      .footer:empty {
        display: none;
      }
    `
  ];

  @property({ type: String, reflect: true }) elevation?: 'sm' | 'md' | 'lg' | 'xl';
  @property({ type: Boolean, reflect: true }) hoverable = false;
  @property({ type: Boolean, reflect: true }) clickable = false;
  @property({ type: String, reflect: true }) padded: 'none' | 'sm' | 'md' | 'lg' | 'xl' = 'lg';

  private handleClick() {
    if (this.clickable) {
      this.emit('naevo-click');
    }
  }

  render() {
    return html`
      <div class="header">
        <slot name="header"></slot>
      </div>
      <div class="body" @click=${this.handleClick}>
        <slot></slot>
      </div>
      <div class="footer">
        <slot name="footer"></slot>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'naevo-card': NaevoCard;
  }
}
