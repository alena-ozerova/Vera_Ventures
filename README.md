# Vera Ventures Website

The official website for Vera Ventures, a community for early-stage founders, innovators, and investors.

## Overview

This project is built with Next.js 14+ using the App Router, TypeScript, Tailwind CSS, and Supabase for authentication. It serves as the V1 landing page for the Vera Ventures community.

The website is designed to be modern, clean, and responsive, with a focus on clear communication of the Vera Ventures value proposition and calls-to-action to guide users toward joining the community.

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS with 21st.dev components
- **Backend & Auth**: Supabase (authentication and database)
- **Deployment**: Vercel (connected to GitHub)
- **Package Manager**: pnpm (preferred)

### UI Components

The project uses a custom implementation of the 21st.dev component library, located in `src/@21st.dev/`. This provides:
- Button component with multiple variants
- Typography components (Heading, Text)
- Layout components (Container, Card, Grid)
- Theme tokens and Tailwind plugin

## Project Structure

```
vera-ventures/
├── src/
│   ├── app/
│   │   ├── (auth)/        # Route group for auth pages (login, signup)
│   │   ├── (landing)/     # Route group for main marketing pages
│   │   │   └── page.tsx   # The main landing page
│   │   ├── layout.tsx     # Root layout (fonts, providers)
│   │   └── globals.css    # Global Tailwind styles
│   │
│   ├── components/
│   │   ├── (core)/        # Reusable UI primitives
│   │   ├── (layout)/      # Header, Footer, Sidebar
│   │   └── (sections)/    # Page-specific sections
│   │       └── landing/   # Hero, Features, CTA, etc.
│   │
│   ├── lib/
│   │   ├── supabase/      # Supabase client, server, and middleware logic
│   │   │   ├── client.ts
│   │   │   └── server.ts
│   │   └── utils.ts       # General utility functions
│   │
│   └── styles/            # Additional global styles (if needed)
│
├── .env.local             # Local secrets (DO NOT COMMIT)
├── .env.example           # Template for env variables
├── next.config.mjs        # Next.js config
├── tailwind.config.ts     # Tailwind config
└── tsconfig.json          # TypeScript config
```

## Getting Started

### Prerequisites

1. **Node.js**: v20.x (LTS) or higher.
2. **Package Manager**: pnpm is preferred. (`npm install -g pnpm`).
3. **Accounts**: GitHub, Vercel, and Supabase.

### Local Setup

1. Clone the repository:
   ```bash
   git clone [repository-url]
   cd vera-ventures
   ```

2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Create a local environment file:
   ```bash
   cp .env.example .env.local
   ```

4. Set up your Supabase project:
   - Go to [Supabase.io](https://supabase.io) and create a new project
   - Save the Project URL and the anon public key
   - Navigate to Authentication → Providers and enable Email
   - Navigate to Authentication → URL Configuration and set the Site URL to `http://localhost:3000` for local development

5. Add your Supabase credentials to `.env.local`:
   ```
   NEXT_PUBLIC_SUPABASE_URL=YOUR_SUPABASE_PROJECT_URL
   NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
   ```

### Running Locally

1. Start the development server:
   ```bash
   pnpm dev
   ```

2. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Development Scripts

- `pnpm dev` - Start the development server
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
│   │   ├── (landing)/     # Route group for main marketing pages
│   │   │   └── page.tsx   # The main landing page
│   │   ├── layout.tsx     # Root layout (fonts, providers)
│   │   └── globals.css    # Global Tailwind styles
│   │
│   ├── components/
│   │   ├── (core)/        # Reusable UI primitives
│   │   ├── (layout)/      # Header, Footer, Sidebar
│   │   └── (sections)/    # Page-specific sections
│   │       └── landing/   # Hero, Features, CTA, etc.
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

## Component Guidelines

When creating components:

1. Use 21st.dev components for all UI elements (Button, Heading, Text, etc.)
2. Place shared components in `src/components/(layout)/` or `src/components/(core)/`
3. Place landing page sections in `src/components/(sections)/landing/`
4. Use TypeScript and adhere to ESLint rules
5. Follow the established naming conventions

## Deployment

### Deploying to Vercel

1. Push your project to GitHub
2. Connect your GitHub repository to Vercel
3. Vercel will auto-detect Next.js and use the default build settings
4. Add environment variables in your Vercel project settings:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Deploy the project
6. Update the Site URL in your Supabase Auth settings to your production Vercel URL

### Environment Variables

Required environment variables:
- `NEXT_PUBLIC_SUPABASE_URL`: Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Your Supabase anon public key

These keys are safe to expose in the browser as they have limited permissions.

## Development Workflow

1. Create a new branch for your feature or fix
2. Make your changes following the component guidelines
3. Test your changes locally with `pnpm dev`
4. Run `pnpm lint` and `pnpm type-check` to ensure code quality
5. Commit your changes with a descriptive commit message
6. Push to your branch and create a pull request

### Code Style

- Use TypeScript for all new code
- Follow the established component structure
- Use semantic HTML elements where appropriate
- Write clear, concise comments for complex logic
- Keep components small and focused on a single responsibility

## Roadmap

### V1 (Current)
- Landing page with key sections
- Supabase authentication integration
- Basic responsive design
- 21st.dev component system

### Future Updates
- User authentication flow
- Member dashboard
- Events page
- Resources section with gated content
- Blog functionality
- Member profiles

## License

[Add your license information here]

## Support

For questions or support regarding this project, please reach out to the development team or create an issue in the repository.# Vera_Ventures
# Vera_Ventures
