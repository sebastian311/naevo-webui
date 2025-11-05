import { html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { NaevoElement } from '../../utils/base-component.js';
import { componentBaseStyles } from '../../styles/component-base.js';
import type { Size, Status } from '../../types/index.js';

/**
 * @tag naevo-badge
 * @summary A badge component for labels, counts, and status indicators
 *
 * @slot - Default slot for badge content
 */
@customElement('naevo-badge')
export class NaevoBadge extends NaevoElement {
  static styles = [
    componentBaseStyles,
    css`
      :host {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: var(--naevo-spacing-xs) var(--naevo-spacing-sm);
        font-size: var(--naevo-font-size-xs);
        font-weight: var(--naevo-font-weight-semibold);
        line-height: 1;
        border-radius: var(--naevo-radius-full);
        white-space: nowrap;
        background-color: var(--naevo-bg-secondary);
        color: var(--naevo-text-primary);
      }

      /* Sizes */
      :host([size='xs']) {
        padding: 0.125rem var(--naevo-spacing-xs);
        font-size: 0.625rem;
      }

      :host([size='sm']) {
        padding: var(--naevo-spacing-xs) var(--naevo-spacing-sm);
        font-size: var(--naevo-font-size-xs);
      }

      :host([size='md']) {
        padding: calc(var(--naevo-spacing-xs) * 1.5) var(--naevo-spacing-md);
        font-size: var(--naevo-font-size-sm);
      }

      :host([size='lg']) {
        padding: var(--naevo-spacing-sm) var(--naevo-spacing-md);
        font-size: var(--naevo-font-size-base);
      }

      /* Variants */
      :host([variant='primary']) {
        background-color: var(--naevo-color-azure);
        color: var(--naevo-text-inverse);
      }

      :host([variant='secondary']) {
        background-color: var(--naevo-bg-tertiary);
        color: var(--naevo-text-primary);
      }

      :host([variant='outline']) {
        background-color: transparent;
        border: 2px solid var(--naevo-color-azure);
        color: var(--naevo-color-azure);
      }

      /* Status */
      :host([status='success']) {
        background-color: var(--naevo-color-success);
        color: white;
      }

      :host([status='warning']) {
        background-color: var(--naevo-color-warning);
        color: white;
      }

      :host([status='error']) {
        background-color: var(--naevo-color-error);
        color: white;
      }

      :host([status='info']) {
        background-color: var(--naevo-color-info);
        color: white;
      }

      /* Dot */
      .dot {
        display: inline-block;
        width: 0.5rem;
        height: 0.5rem;
        border-radius: 50%;
        margin-right: var(--naevo-spacing-xs);
      }

      :host([status='success']) .dot {
        background-color: var(--naevo-color-success-light);
      }

      :host([status='warning']) .dot {
        background-color: var(--naevo-color-warning-light);
      }

      :host([status='error']) .dot {
        background-color: var(--naevo-color-error-light);
      }

      :host([status='info']) .dot {
        background-color: var(--naevo-color-info-light);
      }
    `
  ];

  @property({ type: String, reflect: true }) size: Size = 'sm';
  @property({ type: String, reflect: true }) variant?: 'primary' | 'secondary' | 'outline';
  @property({ type: String, reflect: true }) status?: Status;
  @property({ type: Boolean, reflect: true }) dot = false;

  render() {
    return html`
      ${this.dot && this.status ? html`<span class="dot"></span>` : ''}
      <slot></slot>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'naevo-badge': NaevoBadge;
  }
}
