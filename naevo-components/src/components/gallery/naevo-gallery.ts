import { html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { NaevoElement } from '../../utils/base-component.js';
import { componentBaseStyles } from '../../styles/component-base.js';

/**
 * @tag naevo-gallery
 * @summary A responsive image gallery component
 *
 * @slot - Default slot for gallery items
 *
 * @event naevo-item-click - Emitted when a gallery item is clicked
 */
@customElement('naevo-gallery')
export class NaevoGallery extends NaevoElement {
  static styles = [
    componentBaseStyles,
    css`
      :host {
        display: block;
      }

      .gallery {
        display: grid;
        gap: var(--naevo-spacing-md);
      }

      :host([columns='1']) .gallery {
        grid-template-columns: repeat(1, 1fr);
      }

      :host([columns='2']) .gallery {
        grid-template-columns: repeat(2, 1fr);
      }

      :host([columns='3']) .gallery {
        grid-template-columns: repeat(3, 1fr);
      }

      :host([columns='4']) .gallery {
        grid-template-columns: repeat(4, 1fr);
      }

      :host([columns='5']) .gallery {
        grid-template-columns: repeat(5, 1fr);
      }

      :host([columns='6']) .gallery {
        grid-template-columns: repeat(6, 1fr);
      }

      @media (max-width: 768px) {
        .gallery {
          grid-template-columns: repeat(2, 1fr) !important;
        }
      }

      @media (max-width: 480px) {
        .gallery {
          grid-template-columns: repeat(1, 1fr) !important;
        }
      }

      ::slotted(*) {
        border-radius: var(--naevo-radius-md);
        overflow: hidden;
        transition: transform var(--naevo-transition-fast);
        cursor: pointer;
      }

      ::slotted(*:hover) {
        transform: scale(1.05);
        box-shadow: var(--naevo-shadow-lg);
      }
    `
  ];

  @property({ type: String, reflect: true }) columns: '1' | '2' | '3' | '4' | '5' | '6' = '3';
  @property({ type: String }) gap?: string;

  render() {
    return html`
      <div class="gallery" style=${this.gap ? `gap: ${this.gap}` : ''}>
        <slot></slot>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'naevo-gallery': NaevoGallery;
  }
}
