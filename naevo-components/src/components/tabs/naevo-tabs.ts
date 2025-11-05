import { html, css } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { NaevoElement } from '../../utils/base-component.js';
import { componentBaseStyles } from '../../styles/component-base.js';

/**
 * @tag naevo-tabs
 * @summary A tabs component for organizing content
 *
 * @slot - Default slot for tab panels
 *
 * @event naevo-tab-change - Emitted when the active tab changes
 */
@customElement('naevo-tabs')
export class NaevoTabs extends NaevoElement {
  static styles = [
    componentBaseStyles,
    css`
      :host {
        display: block;
      }

      .tabs-header {
        display: flex;
        border-bottom: 2px solid var(--naevo-border-color);
        gap: var(--naevo-spacing-sm);
        overflow-x: auto;
      }

      .tab-button {
        all: unset;
        padding: var(--naevo-spacing-md) var(--naevo-spacing-lg);
        cursor: pointer;
        color: var(--naevo-text-secondary);
        font-weight: var(--naevo-font-weight-medium);
        border-bottom: 2px solid transparent;
        margin-bottom: -2px;
        transition: all var(--naevo-transition-fast);
        white-space: nowrap;
        user-select: none;
      }

      .tab-button:hover {
        color: var(--naevo-text-primary);
      }

      .tab-button.active {
        color: var(--naevo-color-azure);
        border-bottom-color: var(--naevo-color-azure);
      }

      .tab-button:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }

      .tabs-content {
        padding: var(--naevo-spacing-lg) 0;
      }
    `
  ];

  @property({ type: String, attribute: 'active-tab' }) activeTab = '';
  @state() private tabs: { label: string; value: string; disabled?: boolean }[] = [];

  firstUpdated() {
    this.updateTabs();
  }

  private updateTabs() {
    const slotElements = Array.from(this.querySelectorAll('naevo-tab-panel'));
    this.tabs = slotElements.map((el: any) => ({
      label: el.getAttribute('label') || '',
      value: el.getAttribute('value') || '',
      disabled: el.hasAttribute('disabled')
    }));

    if (!this.activeTab && this.tabs.length > 0) {
      this.activeTab = this.tabs[0].value;
    }

    this.updatePanels();
  }

  private updatePanels() {
    const panels = this.querySelectorAll('naevo-tab-panel');
    panels.forEach((panel: any) => {
      const value = panel.getAttribute('value');
      if (value === this.activeTab) {
        panel.removeAttribute('hidden');
      } else {
        panel.setAttribute('hidden', '');
      }
    });
  }

  private selectTab(value: string, disabled?: boolean) {
    if (disabled) return;

    this.activeTab = value;
    this.updatePanels();
    this.emit('naevo-tab-change', { value });
  }

  render() {
    return html`
      <div class="tabs-header">
        ${this.tabs.map(
          (tab) => html`
            <button
              class="tab-button ${tab.value === this.activeTab ? 'active' : ''}"
              ?disabled=${tab.disabled}
              @click=${() => this.selectTab(tab.value, tab.disabled)}
            >
              ${tab.label}
            </button>
          `
        )}
      </div>
      <div class="tabs-content">
        <slot @slotchange=${this.updateTabs}></slot>
      </div>
    `;
  }
}

/**
 * @tag naevo-tab-panel
 * @summary A tab panel component
 *
 * @slot - Default slot for panel content
 */
@customElement('naevo-tab-panel')
export class NaevoTabPanel extends NaevoElement {
  static styles = [
    componentBaseStyles,
    css`
      :host {
        display: block;
      }

      :host([hidden]) {
        display: none;
      }
    `
  ];

  @property({ type: String }) label = '';
  @property({ type: String }) value = '';
  @property({ type: Boolean }) disabled = false;

  render() {
    return html`<slot></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'naevo-tabs': NaevoTabs;
    'naevo-tab-panel': NaevoTabPanel;
  }
}
