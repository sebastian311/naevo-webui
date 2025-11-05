import { html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { NaevoElement } from '../../utils/base-component.js';
import { componentBaseStyles, focusStyles, disabledStyles } from '../../styles/component-base.js';
import type { Size } from '../../types/index.js';

/**
 * @tag naevo-radio
 * @summary A radio button component
 *
 * @event naevo-change - Emitted when the radio state changes
 *
 * @cssprop --naevo-radio-color - Color of the radio when selected
 */
@customElement('naevo-radio')
export class NaevoRadio extends NaevoElement {
  static styles = [
    componentBaseStyles,
    focusStyles,
    disabledStyles,
    css`
      :host {
        display: inline-flex;
        align-items: center;
      }

      .radio-wrapper {
        display: inline-flex;
        align-items: center;
        gap: var(--naevo-spacing-sm);
        cursor: pointer;
        user-select: none;
      }

      :host([disabled]) .radio-wrapper {
        cursor: not-allowed;
      }

      input[type='radio'] {
        appearance: none;
        width: 1.125rem;
        height: 1.125rem;
        border: 2px solid var(--naevo-border-color);
        border-radius: 50%;
        background-color: var(--naevo-bg-primary);
        cursor: pointer;
        position: relative;
        transition: all var(--naevo-transition-fast);
        flex-shrink: 0;
      }

      input[type='radio']:hover:not(:disabled) {
        border-color: var(--naevo-border-color-hover);
      }

      input[type='radio']:checked {
        border-color: var(--naevo-radio-color, var(--naevo-color-azure));
      }

      input[type='radio']:checked::after {
        content: '';
        position: absolute;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
        width: 0.5rem;
        height: 0.5rem;
        border-radius: 50%;
        background-color: var(--naevo-radio-color, var(--naevo-color-azure));
      }

      input[type='radio']:disabled {
        cursor: not-allowed;
      }

      /* Sizes */
      :host([size='xs']) input[type='radio'] {
        width: 0.875rem;
        height: 0.875rem;
      }

      :host([size='xs']) input[type='radio']:checked::after {
        width: 0.375rem;
        height: 0.375rem;
      }

      :host([size='sm']) input[type='radio'] {
        width: 1rem;
        height: 1rem;
      }

      :host([size='sm']) input[type='radio']:checked::after {
        width: 0.4375rem;
        height: 0.4375rem;
      }

      :host([size='md']) input[type='radio'] {
        width: 1.125rem;
        height: 1.125rem;
      }

      :host([size='md']) input[type='radio']:checked::after {
        width: 0.5rem;
        height: 0.5rem;
      }

      :host([size='lg']) input[type='radio'] {
        width: 1.25rem;
        height: 1.25rem;
      }

      :host([size='lg']) input[type='radio']:checked::after {
        width: 0.625rem;
        height: 0.625rem;
      }

      :host([size='xl']) input[type='radio'] {
        width: 1.5rem;
        height: 1.5rem;
      }

      :host([size='xl']) input[type='radio']:checked::after {
        width: 0.75rem;
        height: 0.75rem;
      }

      label {
        cursor: pointer;
        font-size: var(--naevo-font-size-base);
        color: var(--naevo-text-primary);
      }

      :host([disabled]) label {
        cursor: not-allowed;
      }

      :host([size='xs']) label {
        font-size: var(--naevo-font-size-xs);
      }

      :host([size='sm']) label {
        font-size: var(--naevo-font-size-sm);
      }

      :host([size='lg']) label {
        font-size: var(--naevo-font-size-lg);
      }

      :host([size='xl']) label {
        font-size: var(--naevo-font-size-xl);
      }
    `
  ];

  @property({ type: Boolean, reflect: true }) checked = false;
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property({ type: String }) name = '';
  @property({ type: String }) value = '';
  @property({ type: String }) label = '';
  @property({ type: String, reflect: true }) size: Size = 'md';

  private handleChange(e: Event) {
    const input = e.target as HTMLInputElement;
    this.checked = input.checked;
    this.emit('naevo-change', { checked: this.checked, value: this.value });
  }

  render() {
    return html`
      <div class="radio-wrapper">
        <input
          type="radio"
          name=${this.name}
          value=${this.value}
          .checked=${this.checked}
          ?disabled=${this.disabled}
          @change=${this.handleChange}
          id="radio"
        />
        ${this.label
          ? html`<label for="radio">${this.label}</label>`
          : html`<label for="radio"><slot></slot></label>`}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'naevo-radio': NaevoRadio;
  }
}
