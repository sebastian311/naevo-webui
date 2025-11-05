import { html, css } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';
import { NaevoElement } from '../../utils/base-component.js';
import { componentBaseStyles, focusStyles, disabledStyles } from '../../styles/component-base.js';
import type { Size } from '../../types/index.js';

/**
 * @tag naevo-input
 * @summary A text input component with various types and sizes
 *
 * @slot prefix - Content to display before the input
 * @slot suffix - Content to display after the input
 *
 * @event naevo-input - Emitted when the input value changes
 * @event naevo-change - Emitted when the input loses focus after value change
 * @event naevo-focus - Emitted when the input gains focus
 * @event naevo-blur - Emitted when the input loses focus
 *
 * @cssprop --naevo-input-bg - Background color of the input
 * @cssprop --naevo-input-border-color - Border color of the input
 */
@customElement('naevo-input')
export class NaevoInput extends NaevoElement {
  static styles = [
    componentBaseStyles,
    focusStyles,
    disabledStyles,
    css`
      :host {
        display: block;
        width: 100%;
      }

      .input-wrapper {
        display: flex;
        align-items: center;
        background-color: var(--naevo-input-bg, var(--naevo-bg-primary));
        border: 2px solid var(--naevo-input-border-color, var(--naevo-border-color));
        border-radius: var(--naevo-radius-md);
        transition: all var(--naevo-transition-fast);
        overflow: hidden;
      }

      .input-wrapper:hover:not(.disabled) {
        border-color: var(--naevo-border-color-hover);
      }

      .input-wrapper:focus-within {
        border-color: var(--naevo-border-color-focus);
        box-shadow: 0 0 0 3px rgba(0, 120, 212, 0.1);
      }

      .input-wrapper.error {
        border-color: var(--naevo-color-error);
      }

      .input-wrapper.error:focus-within {
        box-shadow: 0 0 0 3px rgba(209, 52, 56, 0.1);
      }

      .input-wrapper.disabled {
        opacity: 0.6;
        cursor: not-allowed;
        background-color: var(--naevo-bg-secondary);
      }

      input {
        all: unset;
        flex: 1;
        padding: var(--naevo-spacing-sm) var(--naevo-spacing-md);
        font-family: var(--naevo-font-family);
        font-size: var(--naevo-font-size-base);
        color: var(--naevo-text-primary);
        width: 100%;
      }

      input::placeholder {
        color: var(--naevo-text-tertiary);
      }

      input:disabled {
        cursor: not-allowed;
      }

      /* Sizes */
      :host([size='xs']) input {
        padding: var(--naevo-spacing-xs) var(--naevo-spacing-sm);
        font-size: var(--naevo-font-size-xs);
      }

      :host([size='sm']) input {
        padding: calc(var(--naevo-spacing-xs) * 1.5) var(--naevo-spacing-sm);
        font-size: var(--naevo-font-size-sm);
      }

      :host([size='md']) input {
        padding: var(--naevo-spacing-sm) var(--naevo-spacing-md);
        font-size: var(--naevo-font-size-base);
      }

      :host([size='lg']) input {
        padding: var(--naevo-spacing-md) var(--naevo-spacing-lg);
        font-size: var(--naevo-font-size-lg);
      }

      :host([size='xl']) input {
        padding: var(--naevo-spacing-lg) var(--naevo-spacing-xl);
        font-size: var(--naevo-font-size-xl);
      }

      .prefix,
      .suffix {
        display: flex;
        align-items: center;
        padding: 0 var(--naevo-spacing-sm);
        color: var(--naevo-text-secondary);
      }

      .label {
        display: block;
        margin-bottom: var(--naevo-spacing-xs);
        font-size: var(--naevo-font-size-sm);
        font-weight: var(--naevo-font-weight-medium);
        color: var(--naevo-text-primary);
      }

      .helper-text,
      .error-text {
        display: block;
        margin-top: var(--naevo-spacing-xs);
        font-size: var(--naevo-font-size-sm);
        color: var(--naevo-text-secondary);
      }

      .error-text {
        color: var(--naevo-color-error);
      }

      .required {
        color: var(--naevo-color-error);
      }
    `
  ];

  @query('input') inputElement!: HTMLInputElement;

  @property({ type: String }) type: string = 'text';
  @property({ type: String }) name = '';
  @property({ type: String }) value = '';
  @property({ type: String }) placeholder = '';
  @property({ type: String }) label = '';
  @property({ type: String, attribute: 'helper-text' }) helperText = '';
  @property({ type: String, attribute: 'error-text' }) errorText = '';
  @property({ type: Boolean }) required = false;
  @property({ type: Boolean }) disabled = false;
  @property({ type: Boolean }) readonly = false;
  @property({ type: String, reflect: true }) size: Size = 'md';
  @property({ type: String }) autocomplete = 'off';
  @property({ type: Number }) maxlength?: number;
  @property({ type: Number }) minlength?: number;
  @property({ type: String }) pattern?: string;

  private handleInput(e: Event) {
    const input = e.target as HTMLInputElement;
    this.value = input.value;
    this.emit('naevo-input', { value: this.value });
  }

  private handleChange(e: Event) {
    const input = e.target as HTMLInputElement;
    this.value = input.value;
    this.emit('naevo-change', { value: this.value });
  }

  private handleFocus() {
    this.emit('naevo-focus');
  }

  private handleBlur() {
    this.emit('naevo-blur');
  }

  focus() {
    this.inputElement?.focus();
  }

  blur() {
    this.inputElement?.blur();
  }

  render() {
    const hasError = this.errorText.length > 0;
    const wrapperClasses = [
      'input-wrapper',
      hasError ? 'error' : '',
      this.disabled ? 'disabled' : ''
    ]
      .filter(Boolean)
      .join(' ');

    return html`
      ${this.label
        ? html`
            <label class="label">
              ${this.label}
              ${this.required ? html`<span class="required">*</span>` : ''}
            </label>
          `
        : ''}

      <div class=${wrapperClasses}>
        <slot name="prefix" class="prefix"></slot>
        <input
          type=${this.type}
          name=${this.name}
          .value=${this.value}
          placeholder=${this.placeholder}
          ?required=${this.required}
          ?disabled=${this.disabled}
          ?readonly=${this.readonly}
          autocomplete=${this.autocomplete}
          maxlength=${this.maxlength ?? ''}
          minlength=${this.minlength ?? ''}
          pattern=${this.pattern ?? ''}
          @input=${this.handleInput}
          @change=${this.handleChange}
          @focus=${this.handleFocus}
          @blur=${this.handleBlur}
        />
        <slot name="suffix" class="suffix"></slot>
      </div>

      ${this.errorText
        ? html`<span class="error-text">${this.errorText}</span>`
        : this.helperText
        ? html`<span class="helper-text">${this.helperText}</span>`
        : ''}
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'naevo-input': NaevoInput;
  }
}
