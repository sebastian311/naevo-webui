import { LitElement } from 'lit';

/**
 * Base class for all Naevo components
 * Provides common functionality and conventions
 */
export class NaevoElement extends LitElement {
  /**
   * Emits a custom event from the component
   */
  protected emit(eventName: string, detail?: any, options?: CustomEventInit) {
    const event = new CustomEvent(eventName, {
      bubbles: true,
      composed: true,
      detail,
      ...options
    });
    this.dispatchEvent(event);
    return event;
  }

  /**
   * Gets the current theme (light or dark)
   */
  protected getTheme(): 'light' | 'dark' {
    const body = document.body;
    const theme = body.getAttribute('data-theme');
    return theme === 'dark' ? 'dark' : 'light';
  }
}
