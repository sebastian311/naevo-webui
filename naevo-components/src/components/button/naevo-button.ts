import { html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { NaevoElement } from '../../utils/base-component.js';
import { componentBaseStyles, focusStyles, disabledStyles } from '../../styles/component-base.js';
import type { Size, Variant } from '../../types/index.js';

/**
 * @tag naevo-button
 * @summary A customizable button component with multiple variants and sizes
 *
 * @slot - The default slot for button content
 * @slot icon - Slot for an icon before the text
 * @slot icon-after - Slot for an icon after the text
 *
 * @event naevo-click - Emitted when the button is clicked
 *
 * @cssprop --naevo-button-bg - Background color of the button
 * @cssprop --naevo-button-color - Text color of the button
 * @cssprop --naevo-button-border-color - Border color of the button
 */
@customElement('naevo-button')
export class NaevoButton extends NaevoElement {
  static styles = [
    componentBaseStyles,
    focusStyles,
    disabledStyles,
    css`
      :host {
        display: inline-flex;
      }

      button {
        all: unset;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: var(--naevo-spacing-sm);
        padding: var(--naevo-spacing-sm) var(--naevo-spacing-md);
        font-family: var(--naevo-font-family);
        font-size: var(--naevo-font-size-base);
        font-weight: var(--naevo-font-weight-semibold);
        line-height: var(--naevo-line-height-normal);
        border-radius: var(--naevo-radius-md);
        cursor: pointer;
        transition: all var(--naevo-transition-fast);
        user-select: none;
        text-decoration: none;
        white-space: nowrap;
        box-sizing: border-box;
      }

      /* Sizes */
      :host([size='xs']) button {
        padding: var(--naevo-spacing-xs) var(--naevo-spacing-sm);
        font-size: var(--naevo-font-size-xs);
      }

      :host([size='sm']) button {
        padding: calc(var(--naevo-spacing-xs) * 1.5) var(--naevo-spacing-sm);
        font-size: var(--naevo-font-size-sm);
      }

      :host([size='md']) button {
        padding: var(--naevo-spacing-sm) var(--naevo-spacing-md);
        font-size: var(--naevo-font-size-base);
      }

      :host([size='lg']) button {
        padding: var(--naevo-spacing-md) var(--naevo-spacing-lg);
        font-size: var(--naevo-font-size-lg);
      }

      :host([size='xl']) button {
        padding: var(--naevo-spacing-lg) var(--naevo-spacing-xl);
        font-size: var(--naevo-font-size-xl);
      }

      /* Variants */
      /* Primary */
      :host([variant='primary']) button {
        background-color: var(--naevo-button-bg, var(--naevo-color-azure));
        color: var(--naevo-button-color, var(--naevo-text-inverse));
        border: 2px solid transparent;
      }

      :host([variant='primary']) button:hover:not(:disabled) {
        background-color: var(--naevo-color-azure-dark);
      }

      :host([variant='primary']) button:active:not(:disabled) {
        background-color: var(--naevo-color-azure-darker);
      }

      /* Secondary */
      :host([variant='secondary']) button {
        background-color: var(--naevo-bg-secondary);
        color: var(--naevo-text-primary);
        border: 2px solid transparent;
      }

      :host([variant='secondary']) button:hover:not(:disabled) {
        background-color: var(--naevo-bg-hover);
      }

      :host([variant='secondary']) button:active:not(:disabled) {
        background-color: var(--naevo-bg-active);
      }

      /* Outline */
      :host([variant='outline']) button {
        background-color: transparent;
        color: var(--naevo-color-azure);
        border: 2px solid var(--naevo-color-azure);
      }

      :host([variant='outline']) button:hover:not(:disabled) {
        background-color: var(--naevo-color-azure);
        color: var(--naevo-text-inverse);
      }

      /* Ghost */
      :host([variant='ghost']) button {
        background-color: transparent;
        color: var(--naevo-text-primary);
        border: 2px solid transparent;
      }

      :host([variant='ghost']) button:hover:not(:disabled) {
        background-color: var(--naevo-bg-hover);
      }

      /* Link */
      :host([variant='link']) button {
        background-color: transparent;
        color: var(--naevo-color-azure);
        border: none;
        padding: 0;
        text-decoration: underline;
      }

      :host([variant='link']) button:hover:not(:disabled) {
        color: var(--naevo-color-azure-dark);
      }

      /* Full width */
      :host([full-width]) {
        width: 100%;
      }

      :host([full-width]) button {
        width: 100%;
      }

      /* Loading state */
      :host([loading]) button {
        position: relative;
        pointer-events: none;
        color: transparent;
      }

      :host([loading]) button::after {
        content: '';
        position: absolute;
        width: 1em;
        height: 1em;
        border: 2px solid currentColor;
        border-right-color: transparent;
        border-radius: 50%;
        animation: spin 0.6s linear infinite;
        color: var(--naevo-text-inverse);
      }

      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }
    `
  ];

  @property({ type: String, reflect: true }) variant: Variant = 'primary';
  @property({ type: String, reflect: true }) size: Size = 'md';
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property({ type: Boolean, reflect: true }) loading = false;
  @property({ type: String }) type: 'button' | 'submit' | 'reset' = 'button';
  @property({ type: Boolean, reflect: true, attribute: 'full-width' }) fullWidth = false;

  private handleClick() {
    if (!this.disabled && !this.loading) {
      this.emit('naevo-click');
    }
  }

  render() {
    return html`
      <button
        type=${this.type}
        ?disabled=${this.disabled || this.loading}
        @click=${this.handleClick}
      >
        <slot name="icon"></slot>
        <slot></slot>
        <slot name="icon-after"></slot>
      </button>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'naevo-button': NaevoButton;
  }
}
