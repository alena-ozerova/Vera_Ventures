# 21st.dev Component Library

A fictional component library designed specifically for the Vera Ventures website, providing a consistent design system and UI components built on Tailwind CSS.

## Structure

This is a local implementation of the 21st.dev component library for the Vera Ventures project. It includes:

### @21st.dev/react

Core React components used throughout the application:

- **Button**: Customizable button component with multiple variants (default, secondary, outline, ghost, destructive) and sizes (sm, default, lg)
- **Heading**: Heading component with semantic HTML element selection (h1-h6) and size options
- **Text**: Text component with size variants (xs, sm, md, lg, xl)
- **Container**: Responsive container with max-width settings
- **Card**: Flexible card component with default styling
- **Grid**: Grid layout system with responsive columns and gap options

### @21st.dev/theme

Design tokens and theme configuration:

- **Colors**: Extended color palette with support for transparent, current, black, white, and color scales (gray, blue, green, purple)
- **Typography**: Font family definitions for sans-serif and monospace fonts

### @21st.dev/tailwind-plugin

Tailwind CSS plugin that extends the default configuration with:

- Additional utility classes (text-muted, bg-muted, etc.)
- Custom animations (fade-in, slide-up, slide-down)
- Extended theme configuration

## Usage

All components are imported from the main package:

```tsx
import { Button, Heading, Text, Container, Card } from '@21st.dev/react';
import { theme } from '@21st.dev/theme';
```

Components are used throughout the Vera Ventures website to maintain design consistency and development efficiency.

## Note

This is a local implementation created for the Vera Ventures project. In a production environment, these components would be imported from a published npm package.