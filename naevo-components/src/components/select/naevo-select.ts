import { html, css } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';
import { NaevoElement } from '../../utils/base-component.js';
import { componentBaseStyles, focusStyles, disabledStyles } from '../../styles/component-base.js';
import type { Size } from '../../types/index.js';

/**
 * @tag naevo-select
 * @summary A select dropdown component
 *
 * @slot - Default slot for options
 *
 * @event naevo-change - Emitted when the selection changes
 *
 * @cssprop --naevo-select-bg - Background color of the select
 */
@customElement('naevo-select')
export class NaevoSelect extends NaevoElement {
  static styles = [
    componentBaseStyles,
    focusStyles,
    disabledStyles,
    css`
      :host {
        display: block;
        width: 100%;
      }

      .select-wrapper {
        position: relative;
        display: flex;
        align-items: center;
      }

      select {
        all: unset;
        width: 100%;
        padding: var(--naevo-spacing-sm) var(--naevo-spacing-xl) var(--naevo-spacing-sm)
          var(--naevo-spacing-md);
        font-family: var(--naevo-font-family);
        font-size: var(--naevo-font-size-base);
        color: var(--naevo-text-primary);
        background-color: var(--naevo-select-bg, var(--naevo-bg-primary));
        border: 2px solid var(--naevo-border-color);
        border-radius: var(--naevo-radius-md);
        cursor: pointer;
        transition: all var(--naevo-transition-fast);
        appearance: none;
      }

      select:hover:not(:disabled) {
        border-color: var(--naevo-border-color-hover);
      }

      select:focus {
        border-color: var(--naevo-border-color-focus);
        box-shadow: 0 0 0 3px rgba(0, 120, 212, 0.1);
      }

      select:disabled {
        cursor: not-allowed;
        opacity: 0.6;
        background-color: var(--naevo-bg-secondary);
      }

      .arrow {
        position: absolute;
        right: var(--naevo-spacing-md);
        pointer-events: none;
        color: var(--naevo-text-secondary);
        transition: transform var(--naevo-transition-fast);
      }

      :host([size='xs']) select {
        padding: var(--naevo-spacing-xs) var(--naevo-spacing-lg) var(--naevo-spacing-xs)
          var(--naevo-spacing-sm);
        font-size: var(--naevo-font-size-xs);
      }

      :host([size='sm']) select {
        padding: calc(var(--naevo-spacing-xs) * 1.5) var(--naevo-spacing-lg)
          calc(var(--naevo-spacing-xs) * 1.5) var(--naevo-spacing-sm);
        font-size: var(--naevo-font-size-sm);
      }

      :host([size='md']) select {
        padding: var(--naevo-spacing-sm) var(--naevo-spacing-xl) var(--naevo-spacing-sm)
          var(--naevo-spacing-md);
        font-size: var(--naevo-font-size-base);
      }

      :host([size='lg']) select {
        padding: var(--naevo-spacing-md) var(--naevo-spacing-2xl) var(--naevo-spacing-md)
          var(--naevo-spacing-lg);
        font-size: var(--naevo-font-size-lg);
      }

      :host([size='xl']) select {
        padding: var(--naevo-spacing-lg) calc(var(--naevo-spacing-2xl) * 1.5)
          var(--naevo-spacing-lg) var(--naevo-spacing-xl);
        font-size: var(--naevo-font-size-xl);
      }

      .label {
        display: block;
        margin-bottom: var(--naevo-spacing-xs);
        font-size: var(--naevo-font-size-sm);
        font-weight: var(--naevo-font-weight-medium);
        color: var(--naevo-text-primary);
      }

      .helper-text {
        display: block;
        margin-top: var(--naevo-spacing-xs);
        font-size: var(--naevo-font-size-sm);
        color: var(--naevo-text-secondary);
      }

      .required {
        color: var(--naevo-color-error);
      }
    `
  ];

  @query('select') selectElement!: HTMLSelectElement;

  @property({ type: String }) name = '';
  @property({ type: String }) value = '';
  @property({ type: String }) label = '';
  @property({ type: String, attribute: 'helper-text' }) helperText = '';
  @property({ type: Boolean }) required = false;
  @property({ type: Boolean }) disabled = false;
  @property({ type: String, reflect: true }) size: Size = 'md';
  @property({ type: Boolean }) multiple = false;

  private handleChange(e: Event) {
    const select = e.target as HTMLSelectElement;
    this.value = select.value;
    this.emit('naevo-change', { value: this.value });
  }

  render() {
    return html`
      ${this.label
        ? html`
            <label class="label">
              ${this.label}
              ${this.required ? html`<span class="required">*</span>` : ''}
            </label>
          `
        : ''}

      <div class="select-wrapper">
        <select
          name=${this.name}
          .value=${this.value}
          ?required=${this.required}
          ?disabled=${this.disabled}
          ?multiple=${this.multiple}
          @change=${this.handleChange}
        >
          <slot></slot>
        </select>
        <span class="arrow">▼</span>
      </div>

      ${this.helperText ? html`<span class="helper-text">${this.helperText}</span>` : ''}
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'naevo-select': NaevoSelect;
  }
}
