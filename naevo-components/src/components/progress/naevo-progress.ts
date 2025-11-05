import { html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { NaevoElement } from '../../utils/base-component.js';
import { componentBaseStyles } from '../../styles/component-base.js';
import type { Size, Status } from '../../types/index.js';

/**
 * @tag naevo-progress
 * @summary A progress bar component
 *
 * @cssprop --naevo-progress-color - Color of the progress bar
 */
@customElement('naevo-progress')
export class NaevoProgress extends NaevoElement {
  static styles = [
    componentBaseStyles,
    css`
      :host {
        display: block;
        width: 100%;
      }

      .progress-container {
        width: 100%;
        background-color: var(--naevo-bg-tertiary);
        border-radius: var(--naevo-radius-full);
        overflow: hidden;
      }

      .progress-bar {
        height: 100%;
        background-color: var(--naevo-progress-color, var(--naevo-color-azure));
        border-radius: var(--naevo-radius-full);
        transition: width var(--naevo-transition-base);
        display: flex;
        align-items: center;
        justify-content: flex-end;
        padding-right: var(--naevo-spacing-sm);
        color: var(--naevo-text-inverse);
        font-size: var(--naevo-font-size-xs);
        font-weight: var(--naevo-font-weight-semibold);
        white-space: nowrap;
      }

      :host([size='xs']) .progress-container {
        height: 0.25rem;
      }

      :host([size='sm']) .progress-container {
        height: 0.5rem;
      }

      :host([size='md']) .progress-container {
        height: 0.75rem;
      }

      :host([size='lg']) .progress-container {
        height: 1rem;
      }

      :host([size='xl']) .progress-container {
        height: 1.5rem;
      }

      :host([status='success']) .progress-bar {
        background-color: var(--naevo-color-success);
      }

      :host([status='warning']) .progress-bar {
        background-color: var(--naevo-color-warning);
      }

      :host([status='error']) .progress-bar {
        background-color: var(--naevo-color-error);
      }

      :host([status='info']) .progress-bar {
        background-color: var(--naevo-color-info);
      }

      :host([indeterminate]) .progress-bar {
        animation: indeterminate 1.5s ease-in-out infinite;
        width: 30% !important;
      }

      @keyframes indeterminate {
        0% {
          transform: translateX(-100%);
        }
        50% {
          transform: translateX(350%);
        }
        100% {
          transform: translateX(-100%);
        }
      }

      .label {
        display: flex;
        justify-content: space-between;
        margin-bottom: var(--naevo-spacing-xs);
        font-size: var(--naevo-font-size-sm);
        color: var(--naevo-text-secondary);
      }
    `
  ];

  @property({ type: Number }) value = 0;
  @property({ type: Number }) max = 100;
  @property({ type: String, reflect: true }) size: Size = 'md';
  @property({ type: String, reflect: true }) status?: Status;
  @property({ type: Boolean, reflect: true }) indeterminate = false;
  @property({ type: Boolean, attribute: 'show-value' }) showValue = false;
  @property({ type: String }) label = '';

  render() {
    const percentage = Math.min(100, Math.max(0, (this.value / this.max) * 100));

    return html`
      ${this.label
        ? html`
            <div class="label">
              <span>${this.label}</span>
              ${this.showValue && !this.indeterminate
                ? html`<span>${Math.round(percentage)}%</span>`
                : ''}
            </div>
          `
        : ''}

      <div class="progress-container">
        <div class="progress-bar" style="width: ${this.indeterminate ? '30' : percentage}%">
          ${this.showValue && !this.indeterminate && this.size !== 'xs' && this.size !== 'sm'
            ? html`${Math.round(percentage)}%`
            : ''}
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'naevo-progress': NaevoProgress;
  }
}
