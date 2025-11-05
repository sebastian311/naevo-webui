import { html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { NaevoElement } from '../../utils/base-component.js';
import { componentBaseStyles } from '../../styles/component-base.js';
import type { Size } from '../../types/index.js';

/**
 * @tag naevo-spinner
 * @summary A loading spinner component
 *
 * @cssprop --naevo-spinner-color - Color of the spinner
 */
@customElement('naevo-spinner')
export class NaevoSpinner extends NaevoElement {
  static styles = [
    componentBaseStyles,
    css`
      :host {
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }

      .spinner {
        width: 2rem;
        height: 2rem;
        border: 3px solid var(--naevo-border-color);
        border-top-color: var(--naevo-spinner-color, var(--naevo-color-azure));
        border-radius: 50%;
        animation: spin 0.8s linear infinite;
      }

      :host([size='xs']) .spinner {
        width: 1rem;
        height: 1rem;
        border-width: 2px;
      }

      :host([size='sm']) .spinner {
        width: 1.5rem;
        height: 1.5rem;
        border-width: 2px;
      }

      :host([size='md']) .spinner {
        width: 2rem;
        height: 2rem;
        border-width: 3px;
      }

      :host([size='lg']) .spinner {
        width: 3rem;
        height: 3rem;
        border-width: 4px;
      }

      :host([size='xl']) .spinner {
        width: 4rem;
        height: 4rem;
        border-width: 5px;
      }

      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }

      .label {
        margin-left: var(--naevo-spacing-sm);
        color: var(--naevo-text-secondary);
        font-size: var(--naevo-font-size-sm);
      }
    `
  ];

  @property({ type: String, reflect: true }) size: Size = 'md';
  @property({ type: String }) label = '';

  render() {
    return html`
      <div class="spinner"></div>
      ${this.label ? html`<span class="label">${this.label}</span>` : ''}
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'naevo-spinner': NaevoSpinner;
  }
}
