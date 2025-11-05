import { html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { NaevoElement } from '../../utils/base-component.js';
import { componentBaseStyles } from '../../styles/component-base.js';

/**
 * @tag naevo-divider
 * @summary A divider line component for separating content
 *
 * @slot - Optional text content for labeled dividers
 */
@customElement('naevo-divider')
export class NaevoDivider extends NaevoElement {
  static styles = [
    componentBaseStyles,
    css`
      :host {
        display: block;
        margin: var(--naevo-spacing-md) 0;
      }

      :host([orientation='vertical']) {
        display: inline-block;
        height: auto;
        align-self: stretch;
        margin: 0 var(--naevo-spacing-md);
      }

      .divider {
        display: flex;
        align-items: center;
        text-align: center;
        color: var(--naevo-text-secondary);
        font-size: var(--naevo-font-size-sm);
      }

      .divider::before,
      .divider::after {
        content: '';
        flex: 1;
        border-bottom: 1px solid var(--naevo-border-color);
      }

      :host([orientation='vertical']) .divider::before,
      :host([orientation='vertical']) .divider::after {
        border-bottom: none;
        border-left: 1px solid var(--naevo-border-color);
      }

      .divider:not(:empty)::before {
        margin-right: var(--naevo-spacing-md);
      }

      .divider:not(:empty)::after {
        margin-left: var(--naevo-spacing-md);
      }

      :host([orientation='vertical']) .divider:not(:empty)::before {
        margin-right: 0;
        margin-bottom: var(--naevo-spacing-md);
      }

      :host([orientation='vertical']) .divider:not(:empty)::after {
        margin-left: 0;
        margin-top: var(--naevo-spacing-md);
      }

      :host([dashed]) .divider::before,
      :host([dashed]) .divider::after {
        border-style: dashed;
      }

      :host([dotted]) .divider::before,
      :host([dotted]) .divider::after {
        border-style: dotted;
      }
    `
  ];

  @property({ type: String, reflect: true }) orientation: 'horizontal' | 'vertical' = 'horizontal';
  @property({ type: Boolean, reflect: true }) dashed = false;
  @property({ type: Boolean, reflect: true }) dotted = false;

  render() {
    return html`
      <div class="divider">
        <slot></slot>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'naevo-divider': NaevoDivider;
  }
}
