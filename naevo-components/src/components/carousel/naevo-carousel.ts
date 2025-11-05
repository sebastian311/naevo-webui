import { html, css } from 'lit';
import { customElement, property, state, query } from 'lit/decorators.js';
import { NaevoElement } from '../../utils/base-component.js';
import { componentBaseStyles } from '../../styles/component-base.js';

/**
 * @tag naevo-carousel
 * @summary A carousel component for displaying sliding content
 *
 * @slot - Default slot for carousel items
 *
 * @event naevo-slide-change - Emitted when the active slide changes
 */
@customElement('naevo-carousel')
export class NaevoCarousel extends NaevoElement {
  static styles = [
    componentBaseStyles,
    css`
      :host {
        display: block;
        position: relative;
        overflow: hidden;
      }

      .carousel-container {
        position: relative;
        width: 100%;
        overflow: hidden;
      }

      .carousel-track {
        display: flex;
        transition: transform var(--naevo-transition-base);
      }

      ::slotted(*) {
        flex: 0 0 100%;
        width: 100%;
      }

      .controls {
        position: absolute;
        top: 50%;
        width: 100%;
        display: flex;
        justify-content: space-between;
        transform: translateY(-50%);
        pointer-events: none;
      }

      .control-button {
        all: unset;
        width: 2.5rem;
        height: 2.5rem;
        display: flex;
        align-items: center;
        justify-content: center;
        background-color: rgba(255, 255, 255, 0.9);
        border-radius: 50%;
        cursor: pointer;
        pointer-events: all;
        transition: all var(--naevo-transition-fast);
        box-shadow: var(--naevo-shadow-md);
        color: var(--naevo-text-primary);
      }

      .control-button:hover {
        background-color: white;
        transform: scale(1.1);
      }

      .control-button:disabled {
        opacity: 0.3;
        cursor: not-allowed;
      }

      .control-button:disabled:hover {
        transform: none;
      }

      .indicators {
        display: flex;
        justify-content: center;
        gap: var(--naevo-spacing-sm);
        margin-top: var(--naevo-spacing-md);
      }

      .indicator {
        width: 0.5rem;
        height: 0.5rem;
        border-radius: 50%;
        background-color: var(--naevo-border-color);
        cursor: pointer;
        transition: all var(--naevo-transition-fast);
      }

      .indicator.active {
        background-color: var(--naevo-color-azure);
        width: 1.5rem;
        border-radius: var(--naevo-radius-full);
      }

      .indicator:hover {
        background-color: var(--naevo-color-azure-light);
      }
    `
  ];

  @query('.carousel-track') track!: HTMLElement;
  @state() private currentIndex = 0;
  @state() private itemCount = 0;

  @property({ type: Boolean }) autoplay = false;
  @property({ type: Number }) interval = 5000;
  @property({ type: Boolean }) loop = true;
  @property({ type: Boolean, attribute: 'show-controls' }) showControls = true;
  @property({ type: Boolean, attribute: 'show-indicators' }) showIndicators = true;

  private autoplayInterval?: number;

  connectedCallback() {
    super.connectedCallback();
    this.updateItemCount();
    if (this.autoplay) {
      this.startAutoplay();
    }
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.stopAutoplay();
  }

  private updateItemCount() {
    const slot = this.shadowRoot?.querySelector('slot');
    if (slot) {
      this.itemCount = slot.assignedElements().length;
    }
  }

  private startAutoplay() {
    this.stopAutoplay();
    this.autoplayInterval = window.setInterval(() => {
      this.next();
    }, this.interval);
  }

  private stopAutoplay() {
    if (this.autoplayInterval) {
      clearInterval(this.autoplayInterval);
    }
  }

  private updateTransform() {
    if (this.track) {
      this.track.style.transform = `translateX(-${this.currentIndex * 100}%)`;
    }
  }

  next() {
    if (this.currentIndex < this.itemCount - 1) {
      this.currentIndex++;
    } else if (this.loop) {
      this.currentIndex = 0;
    }
    this.updateTransform();
    this.emit('naevo-slide-change', { index: this.currentIndex });
  }

  prev() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
    } else if (this.loop) {
      this.currentIndex = this.itemCount - 1;
    }
    this.updateTransform();
    this.emit('naevo-slide-change', { index: this.currentIndex });
  }

  goTo(index: number) {
    if (index >= 0 && index < this.itemCount) {
      this.currentIndex = index;
      this.updateTransform();
      this.emit('naevo-slide-change', { index: this.currentIndex });
    }
  }

  render() {
    return html`
      <div class="carousel-container">
        <div class="carousel-track">
          <slot @slotchange=${this.updateItemCount}></slot>
        </div>

        ${this.showControls
          ? html`
              <div class="controls">
                <button
                  class="control-button"
                  @click=${this.prev}
                  ?disabled=${!this.loop && this.currentIndex === 0}
                >
                  ←
                </button>
                <button
                  class="control-button"
                  @click=${this.next}
                  ?disabled=${!this.loop && this.currentIndex === this.itemCount - 1}
                >
                  →
                </button>
              </div>
            `
          : ''}
      </div>

      ${this.showIndicators && this.itemCount > 1
        ? html`
            <div class="indicators">
              ${Array.from({ length: this.itemCount }, (_, i) => html`
                <div
                  class="indicator ${i === this.currentIndex ? 'active' : ''}"
                  @click=${() => this.goTo(i)}
                ></div>
              `)}
            </div>
          `
        : ''}
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'naevo-carousel': NaevoCarousel;
  }
}
