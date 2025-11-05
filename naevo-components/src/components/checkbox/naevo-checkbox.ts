import { html, css } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';
import { NaevoElement } from '../../utils/base-component.js';
import { componentBaseStyles, focusStyles, disabledStyles } from '../../styles/component-base.js';
import type { Size } from '../../types/index.js';

/**
 * @tag naevo-checkbox
 * @summary A checkbox component with indeterminate state support
 *
 * @event naevo-change - Emitted when the checkbox state changes
 *
 * @cssprop --naevo-checkbox-color - Color of the checkbox when checked
 */
@customElement('naevo-checkbox')
export class NaevoCheckbox extends NaevoElement {
  static styles = [
    componentBaseStyles,
    focusStyles,
    disabledStyles,
    css`
      :host {
        display: inline-flex;
        align-items: center;
      }

      .checkbox-wrapper {
        display: inline-flex;
        align-items: center;
        gap: var(--naevo-spacing-sm);
        cursor: pointer;
        user-select: none;
      }

      :host([disabled]) .checkbox-wrapper {
        cursor: not-allowed;
      }

      input[type='checkbox'] {
        appearance: none;
        width: 1.125rem;
        height: 1.125rem;
        border: 2px solid var(--naevo-border-color);
        border-radius: var(--naevo-radius-sm);
        background-color: var(--naevo-bg-primary);
        cursor: pointer;
        position: relative;
        transition: all var(--naevo-transition-fast);
        flex-shrink: 0;
      }

      input[type='checkbox']:hover:not(:disabled) {
        border-color: var(--naevo-border-color-hover);
      }

      input[type='checkbox']:checked {
        background-color: var(--naevo-checkbox-color, var(--naevo-color-azure));
        border-color: var(--naevo-checkbox-color, var(--naevo-color-azure));
      }

      input[type='checkbox']:checked::after {
        content: '';
        position: absolute;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -60%) rotate(45deg);
        width: 0.25rem;
        height: 0.5rem;
        border: solid white;
        border-width: 0 2px 2px 0;
      }

      input[type='checkbox']:indeterminate {
        background-color: var(--naevo-checkbox-color, var(--naevo-color-azure));
        border-color: var(--naevo-checkbox-color, var(--naevo-color-azure));
      }

      input[type='checkbox']:indeterminate::after {
        content: '';
        position: absolute;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
        width: 0.625rem;
        height: 2px;
        background-color: white;
      }

      input[type='checkbox']:disabled {
        cursor: not-allowed;
      }

      /* Sizes */
      :host([size='xs']) input[type='checkbox'] {
        width: 0.875rem;
        height: 0.875rem;
      }

      :host([size='sm']) input[type='checkbox'] {
        width: 1rem;
        height: 1rem;
      }

      :host([size='md']) input[type='checkbox'] {
        width: 1.125rem;
        height: 1.125rem;
      }

      :host([size='lg']) input[type='checkbox'] {
        width: 1.25rem;
        height: 1.25rem;
      }

      :host([size='xl']) input[type='checkbox'] {
        width: 1.5rem;
        height: 1.5rem;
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

  @query('input') inputElement!: HTMLInputElement;

  @property({ type: Boolean, reflect: true }) checked = false;
  @property({ type: Boolean, reflect: true }) indeterminate = false;
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property({ type: String }) name = '';
  @property({ type: String }) value = 'on';
  @property({ type: String }) label = '';
  @property({ type: String, reflect: true }) size: Size = 'md';

  updated(changedProperties: Map<string, any>) {
    if (changedProperties.has('indeterminate') && this.inputElement) {
      this.inputElement.indeterminate = this.indeterminate;
    }
  }

  private handleChange(e: Event) {
    const input = e.target as HTMLInputElement;
    this.checked = input.checked;
    this.indeterminate = false;
    this.emit('naevo-change', { checked: this.checked });
  }

  render() {
    return html`
      <div class="checkbox-wrapper">
        <input
          type="checkbox"
          name=${this.name}
          value=${this.value}
          .checked=${this.checked}
          .indeterminate=${this.indeterminate}
          ?disabled=${this.disabled}
          @change=${this.handleChange}
          id="checkbox"
        />
        ${this.label
          ? html`<label for="checkbox">${this.label}</label>`
          : html`<label for="checkbox"><slot></slot></label>`}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'naevo-checkbox': NaevoCheckbox;
  }
}
