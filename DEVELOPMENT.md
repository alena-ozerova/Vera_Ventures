# Vera Ventures Website - Development Guide

This guide provides detailed instructions for developing and maintaining the Vera Ventures website.

## Table of Contents

- [Local Development](#local-development)
- [Project Structure](#project-structure)
- [Component Development](#component-development)
- [Code Style](#code-style)
- [Testing](#testing)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)

## Local Development

### Prerequisites

1. **Node.js**: v20.x (LTS) or higher
2. **Package Manager**: pnpm (preferred)
   ```bash
   npm install -g pnpm
   ```
3. **Supabase Account**: For authentication and database

### Quick Start

1. Clone the repository:
   ```bash
   git clone [repository-url]
   cd vera-ventures
   ```

2. Run the setup script:
   ```bash
   ./setup.sh
   ```
   
   Or manually:
   ```bash
   pnpm install
   cp .env.example .env.local
   ```

3. Configure Supabase:
   - Go to [Supabase.io](https://supabase.io) and create a new project
   - Save the Project URL and the anon public key
   - Navigate to Authentication → Providers and enable Email
   - Navigate to Authentication → URL Configuration and set the Site URL to `http://localhost:3000`
   
4. Update `.env.local` with your Supabase credentials:
   ```
   NEXT_PUBLIC_SUPABASE_URL=YOUR_SUPABASE_PROJECT_URL
   NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
   ```

5. Start the development server:
   ```bash
   pnpm dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

### Development Scripts

- `pnpm dev` - Start the development server with hot reload
- `pnpm build` - Build the application for production
- `pnpm start` - Start the production server
- `pnpm lint` - Run ESLint
- `pnpm type-check` - Run TypeScript type checking without emitting files
- `pnpm format` - Format code with Prettier
- `pnpm clean` - Remove the .next directory

## Project Structure

The project follows the Next.js App Router structure with a `src` directory:

```
vera-ventures/
├── src/
│   ├── app/
│   │   ├── (auth)/        # Route group for auth pages (login, signup)
│   │   │   ├── login/
│   │   │   │   └── page.tsx
│   │   │   └── layout.tsx
│   │   ├── (landing)/     # Route group for main marketing pages
│   │   │   └── page.tsx   # The main landing page
│   │   ├── layout.tsx     # Root layout (fonts, providers)
│   │   └── globals.css    # Global Tailwind styles
│   │
│   ├── components/
│   │   ├── (core)/        # Reusable UI primitives
│   │   ├── (layout)/      # Header, Footer, Sidebar
│   │   │   ├── Header.tsx
│   │   │   └── Footer.tsx
│   │   └── (sections)/    # Page-specific sections
│   │       └── landing/   # Hero, Features, CTA, etc.
│   │           ├── HeroSection.tsx
│   │           ├── AboutSection.tsx
│   │           ├── BenefitsSection.tsx
│   │           └── CTASection.tsx
│   │
│   ├── lib/
│   │   ├── supabase/      # Supabase client, server, and middleware logic
│   │   │   ├── client.ts
│   │   │   └── server.ts
│   │   └── utils.ts       # General utility functions
│   │
│   └── @21st.dev/         # Local implementation of 21st.dev components
│       ├── react/         # React components
│       ├── theme/         # Design tokens
│       └── tailwind-plugin/ # Tailwind CSS plugin
│
├── .env.local             # Local secrets (DO NOT COMMIT)
├── .env.example           # Template for env variables
├── next.config.mjs        # Next.js config
├── tailwind.config.ts     # Tailwind config
└── tsconfig.json          # TypeScript config
```

## Component Development

### 21st.dev Components

The project uses a local implementation of the 21st.dev component library located in `src/@21st.dev/`. This includes:

#### Button Component

```tsx
import { Button } from '@21st.dev/react/Button';

// Variants: default, secondary, outline, ghost, destructive
// Sizes: sm, default, lg

<Button variant="secondary" size="lg">
  Click me
</Button>
```

#### Typography Components

```tsx
import { Heading, Text } from '@21st.dev/react/Typography';

// Heading: as (h1-h6), size (xs, sm, md, lg, xl, 2xl, 3xl, 4xl)
// Text: size (xs, sm, md, lg, xl)

<Heading as="h1" size="2xl">Main heading</Heading>
<Text size="lg">Paragraph text</Text>
```

#### Layout Components

```tsx
import { Container, Card, Grid } from '@21st.dev/react/Layout';

// Container: Responsive container with max-width settings
// Card: Flexible card component with default styling
// Grid: Grid layout system with responsive columns (1-12) and gap options

<Container>
  <Grid cols={3} gap="md">
    <Card>Card content</Card>
    <Card>Card content</Card>
    <Card>Card content</Card>
  </Grid>
</Container>
```

### Creating New Components

1. **Layout Components**: Place shared components like Header, Footer in `src/components/(layout)/`
2. **Core Components**: Place reusable UI primitives in `src/components/(core)/`
3. **Section Components**: Place page-specific sections in `src/components/(sections)/[pageName]/`

Example of creating a new section:

```tsx
// src/components/(sections)/landing/TestimonialSection.tsx
import { Heading, Text } from '@21st.dev/react/Typography';
import { Container, Card } from '@21st.dev/react/Layout';

export function TestimonialSection() {
  return (
    <section className="py-20">
      <Container className="px-4">
        <div className="text-center mb-16">
          <Heading as="h2" size="lg" className="mb-4">
            What Our Members Say
          </Heading>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Testimonial cards */}
        </div>
      </Container>
    </section>
  );
}
```

### Updating the Landing Page

To add a new section to the landing page:

1. Create the section component in `src/components/(sections)/landing/`
2. Import it in `src/app/(landing)/page.tsx`
3. Add it to the JSX:

```tsx
// src/app/(landing)/page.tsx
import { Header } from '@/components/(layout)/Header'
import { HeroSection } from '@/components/(sections)/landing/HeroSection'
import { TestimonialSection } from '@/components/(sections)/landing/TestimonialSection' // New import
import { Footer } from '@/components/(layout)/Footer'

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <TestimonialSection /> {/* New section */}
      </main>
      <Footer />
    </div>
  )
}
```

## Code Style

### TypeScript

- Use strict TypeScript mode
- Define types for all props and interfaces
- Use type assertions sparingly
- Prefer `interface` for object shapes, `type` for unions/primitives

### React

- Use functional components with hooks
- Use TypeScript for all components
- Prefer arrow function components
- Destructure props in the function signature

### Tailwind CSS

- Use utility classes for all styling
- Avoid writing custom CSS
- Use the 21st.dev theme tokens when available
- Keep class names organized: layout, typography, colors, states

```tsx
// Good
<div className="flex flex-col items-center justify-center p-4 md:p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">

// Bad
<div className="some-custom-class">
```

### Naming Conventions

- Components: PascalCase (e.g., `Header`, `HeroSection`)
- Files: PascalCase.tsx for components, camelCase.ts for utilities
- Functions: camelCase
- Constants: UPPER_SNAKE_CASE
- CSS Classes: kebab-case

## Testing

### Manual Testing

1. Test responsive design at different viewport sizes (mobile, tablet, desktop)
2. Test navigation between pages
3. Test authentication flow
4. Test form submissions
5. Test all interactive elements

### Code Quality Checks

Before committing:

1. Run `pnpm lint` to check for ESLint errors
2. Run `pnpm type-check` to verify TypeScript types
3. Run `pnpm build` to ensure the production build succeeds

## Deployment

### Local Build Test

Before deploying to production:

```bash
pnpm build
pnpm start
```

This will run the production build locally to verify everything works as expected.

### Deploying to Vercel

1. Push your changes to GitHub
2. Connect your repository to Vercel
3. Configure environment variables in Vercel:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy the project

### Environment Variables

- Development: `.env.local` (not committed to git)
- Production: Configured in Vercel dashboard

## Troubleshooting

### Common Issues

1. **Module Resolution Errors**: Make sure all imports are correctly pointing to the local 21st.dev components
2. **Tailwind CSS Not Working**: Check that `tailwind.config.ts` is correctly configured and that `globals.css` includes the Tailwind directives
3. **Supabase Connection Issues**: Verify that environment variables are correctly set in `.env.local` and that your Supabase project is configured
4. **TypeScript Errors**: Run `pnpm type-check` to see detailed error messages

### Getting Help

1. Check the browser console for JavaScript errors
2. Check the terminal for build errors
3. Review the [Next.js documentation](https://nextjs.org/docs)
4. Review the [Supabase documentation](https://supabase.com/docs)

### Debugging Tips

1. Use `console.log()` for quick debugging
2. Use the React DevTools browser extension
3. Use the Next.js built-in error pages for detailed stack traces
4. Check the Network tab in browser DevTools for API requests

## Development Workflow

1. Create a new branch for your feature or fix
2. Make your changes following the component guidelines
3. Test your changes locally with `pnpm dev`
4. Run `pnpm lint` and `pnpm type-check` to ensure code quality
5. Commit your changes with a descriptive commit message
6. Push to your branch and create a pull request
7. Address any feedback from code review
8. Merge to main branch after approval

## Contributing

When contributing to this project:

1. Follow the established folder structure
2. Use 21st.dev components for all UI elements
3. Write TypeScript and adhere to ESLint rules
4. Test your changes locally before submitting
5. Provide clear and descriptive commit messages
6. Update documentation as needed
```

This completes the initial setup and configuration of the Vera Ventures website project. The project is now ready for development with:

1. A complete folder structure following Next.js 14+ App Router conventions
2. Local implementation of the 21st.dev component library
3. Supabase integration for authentication
4. All the necessary landing page components
5. Comprehensive documentation for development

To get started with development, run `./setup.sh` in the project directory to install dependencies and create the necessary environment files.