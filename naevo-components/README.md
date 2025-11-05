# Naevo Web Components

A comprehensive, elegant Azure-inspired web component library built with Lit and documented with Storybook.

## Features

- 🎨 **Azure-inspired Design** - Clean, elegant UI inspired by Azure design principles
- 🌓 **Dark/Light Mode** - Full support for both themes out of the box
- ♿ **Accessible** - Built with accessibility in mind
- 📦 **Tree-shakeable** - Import only what you need
- 🎯 **TypeScript** - Full TypeScript support
- 📖 **Storybook** - Comprehensive documentation and examples
- 🚀 **Web Standards** - Built on native Web Components (Custom Elements)

## Installation

```bash
npm install @naevo/components
```

## Usage

### HTML (via CDN)

```html
<!DOCTYPE html>
<html>
<head>
  <link rel="stylesheet" href="https://unpkg.com/@naevo/components/dist/styles/index.css">
</head>
<body data-theme="light">
  <naevo-button variant="primary">Click Me</naevo-button>

  <script type="module">
    import '@naevo/components';
  </script>
</body>
</html>
```

### JavaScript/TypeScript

```typescript
import '@naevo/components';
import '@naevo/components/styles';

// Or import specific components
import { NaevoButton } from '@naevo/components';
```

### Frameworks

#### React
```jsx
import '@naevo/components';

function App() {
  return (
    <naevo-button variant="primary" onClick={() => console.log('clicked')}>
      Click Me
    </naevo-button>
  );
}
```

#### Vue
```vue
<template>
  <naevo-button variant="primary" @naevo-click="handleClick">
    Click Me
  </naevo-button>
</template>

<script>
import '@naevo/components';

export default {
  methods: {
    handleClick() {
      console.log('clicked');
    }
  }
}
</script>
```

#### Svelte
```svelte
<script>
  import '@naevo/components';

  function handleClick() {
    console.log('clicked');
  }
</script>

<naevo-button variant="primary" on:naevo-click={handleClick}>
  Click Me
</naevo-button>
```

## Components

### Basic Components
- **naevo-button** - Button component with multiple variants
- **naevo-input** - Text input with validation
- **naevo-checkbox** - Checkbox with indeterminate state
- **naevo-radio** - Radio button
- **naevo-select** - Dropdown select

### Layout Components
- **naevo-card** - Card container with header and footer
- **naevo-divider** - Visual separator

### Navigation Components
- **naevo-tabs** / **naevo-tab-panel** - Tabbed interface

### Feedback Components
- **naevo-alert** - Alert messages
- **naevo-spinner** - Loading spinner
- **naevo-progress** - Progress bar

### Data Display Components
- **naevo-badge** - Badges and labels
- **naevo-avatar** - User avatar

### Advanced Components
- **naevo-accordion** / **naevo-accordion-item** - Collapsible sections
- **naevo-carousel** - Image/content carousel
- **naevo-gallery** - Responsive image gallery

## Theming

### Dark Mode

Add `data-theme="dark"` to your body or any container:

```html
<body data-theme="dark">
  <!-- Your app -->
</body>
```

### Custom Colors

Override CSS custom properties:

```css
:root {
  --naevo-color-azure: #your-color;
  --naevo-color-azure-dark: #your-dark-color;
  /* ... more customizations */
}
```

## Development

### Install Dependencies
```bash
npm install
```

### Run Storybook
```bash
npm run dev
```

### Build Library
```bash
npm run build
```

### Build Storybook
```bash
npm run build-storybook
```

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Android)

## Contributing

Contributions are welcome! Please read our contributing guidelines before submitting PRs.

## License

MIT License - see LICENSE file for details

## Credits

Inspired by:
- Azure Design System
- Lion Web Components
- Material Design

---

Made with ❤️ by the Naevo team
