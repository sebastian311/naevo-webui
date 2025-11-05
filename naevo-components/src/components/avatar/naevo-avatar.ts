import { html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { NaevoElement } from '../../utils/base-component.js';
import { componentBaseStyles } from '../../styles/component-base.js';
import type { Size } from '../../types/index.js';

/**
 * @tag naevo-avatar
 * @summary An avatar component for displaying user images or initials
 *
 * @slot - Default slot for custom content
 */
@customElement('naevo-avatar')
export class NaevoAvatar extends NaevoElement {
  static styles = [
    componentBaseStyles,
    css`
      :host {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        background-color: var(--naevo-color-azure);
        color: var(--naevo-text-inverse);
        font-weight: var(--naevo-font-weight-semibold);
        overflow: hidden;
        flex-shrink: 0;
      }

      :host([size='xs']) {
        width: 1.5rem;
        height: 1.5rem;
        font-size: var(--naevo-font-size-xs);
      }

      :host([size='sm']) {
        width: 2rem;
        height: 2rem;
        font-size: var(--naevo-font-size-sm);
      }

      :host([size='md']) {
        width: 2.5rem;
        height: 2.5rem;
        font-size: var(--naevo-font-size-base);
      }

      :host([size='lg']) {
        width: 3.5rem;
        height: 3.5rem;
        font-size: var(--naevo-font-size-lg);
      }

      :host([size='xl']) {
        width: 5rem;
        height: 5rem;
        font-size: var(--naevo-font-size-2xl);
      }

      :host([shape='square']) {
        border-radius: var(--naevo-radius-md);
      }

      :host([shape='rounded']) {
        border-radius: var(--naevo-radius-lg);
      }

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      .initials {
        user-select: none;
      }

      .icon {
        display: flex;
        align-items: center;
        justify-content: center;
      }
    `
  ];

  @property({ type: String }) src = '';
  @property({ type: String }) alt = '';
  @property({ type: String }) initials = '';
  @property({ type: String, reflect: true }) size: Size = 'md';
  @property({ type: String, reflect: true }) shape: 'circle' | 'square' | 'rounded' = 'circle';

  private getInitials(name: string): string {
    if (!name) return '?';
    const parts = name.trim().split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return parts[0].substring(0, 2).toUpperCase();
  }

  render() {
    if (this.src) {
      return html`<img src=${this.src} alt=${this.alt || ''} />`;
    }

    const displayInitials = this.initials || this.getInitials(this.alt);

    return html`
      <slot>
        <div class="initials">${displayInitials}</div>
      </slot>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'naevo-avatar': NaevoAvatar;
  }
}
