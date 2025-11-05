import { css } from 'lit';

/**
 * Base styles shared across all Naevo components
 */
export const componentBaseStyles = css`
  :host {
    box-sizing: border-box;
    display: inline-block;
    font-family: var(--naevo-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif);
  }

  *,
  *::before,
  *::after {
    box-sizing: inherit;
  }
`;

/**
 * Focus styles for interactive elements
 */
export const focusStyles = css`
  :focus-visible {
    outline: 2px solid var(--naevo-border-color-focus, #0078d4);
    outline-offset: 2px;
  }
`;

/**
 * Disabled styles for interactive elements
 */
export const disabledStyles = css`
  :host([disabled]) {
    pointer-events: none;
    opacity: 0.6;
    cursor: not-allowed;
  }
`;
