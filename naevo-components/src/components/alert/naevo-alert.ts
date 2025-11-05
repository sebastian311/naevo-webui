import { html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { NaevoElement } from '../../utils/base-component.js';
import { componentBaseStyles } from '../../styles/component-base.js';
import type { Status } from '../../types/index.js';

/**
 * @tag naevo-alert
 * @summary An alert component for displaying important messages
 *
 * @slot - Default slot for alert content
 * @slot title - Slot for alert title
 * @slot icon - Slot for custom icon
 *
 * @event naevo-close - Emitted when the alert is closed
 */
@customElement('naevo-alert')
export class NaevoAlert extends NaevoElement {
  static styles = [
    componentBaseStyles,
    css`
      :host {
        display: block;
        padding: var(--naevo-spacing-md) var(--naevo-spacing-lg);
        border-radius: var(--naevo-radius-md);
        border-left: 4px solid;
        background-color: var(--naevo-bg-secondary);
        margin-bottom: var(--naevo-spacing-md);
      }

      .alert {
        display: flex;
        align-items: flex-start;
        gap: var(--naevo-spacing-md);
      }

      .icon {
        flex-shrink: 0;
        font-size: var(--naevo-font-size-xl);
        line-height: 1;
      }

      .content {
        flex: 1;
      }

      .title {
        font-weight: var(--naevo-font-weight-semibold);
        margin-bottom: var(--naevo-spacing-xs);
      }

      .close {
        all: unset;
        flex-shrink: 0;
        cursor: pointer;
        color: var(--naevo-text-secondary);
        font-size: var(--naevo-font-size-lg);
        line-height: 1;
        transition: color var(--naevo-transition-fast);
      }

      .close:hover {
        color: var(--naevo-text-primary);
      }

      /* Status variants */
      :host([status='success']) {
        border-left-color: var(--naevo-color-success);
        background-color: rgba(16, 124, 16, 0.1);
      }

      :host([status='success']) .icon {
        color: var(--naevo-color-success);
      }

      :host([status='warning']) {
        border-left-color: var(--naevo-color-warning);
        background-color: rgba(255, 140, 0, 0.1);
      }

      :host([status='warning']) .icon {
        color: var(--naevo-color-warning);
      }

      :host([status='error']) {
        border-left-color: var(--naevo-color-error);
        background-color: rgba(209, 52, 56, 0.1);
      }

      :host([status='error']) .icon {
        color: var(--naevo-color-error);
      }

      :host([status='info']) {
        border-left-color: var(--naevo-color-info);
        background-color: rgba(0, 183, 195, 0.1);
      }

      :host([status='info']) .icon {
        color: var(--naevo-color-info);
      }
    `
  ];

  @property({ type: String, reflect: true }) status: Status = 'info';
  @property({ type: String }) title = '';
  @property({ type: Boolean, reflect: true }) closable = false;

  private getDefaultIcon() {
    switch (this.status) {
      case 'success':
        return '✓';
      case 'warning':
        return '⚠';
      case 'error':
        return '✕';
      case 'info':
      default:
        return 'ℹ';
    }
  }

  private handleClose() {
    this.emit('naevo-close');
    this.remove();
  }

  render() {
    return html`
      <div class="alert">
        <div class="icon">
          <slot name="icon">${this.getDefaultIcon()}</slot>
        </div>
        <div class="content">
          ${this.title
            ? html`<div class="title">${this.title}</div>`
            : html`<slot name="title"></slot>`}
          <slot></slot>
        </div>
        ${this.closable
          ? html`<button class="close" @click=${this.handleClose}>×</button>`
          : ''}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'naevo-alert': NaevoAlert;
  }
}
