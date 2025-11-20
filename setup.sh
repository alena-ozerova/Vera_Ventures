#!/bin/bash

# Vera Ventures Website Setup Script
echo "🚀 Setting up Vera Ventures Website..."

# Check if pnpm is installed
if ! command -v pnpm &> /dev/null
then
    echo "⚠️ pnpm is not installed. Please install pnpm first:"
    echo "   npm install -g pnpm"
    exit 1
fi

# Install dependencies
echo "📦 Installing dependencies..."
pnpm install

# Create local environment file if it doesn't exist
if [ ! -f .env.local ]; then
    echo "📝 Creating .env.local file..."
    cp .env.example .env.local
    echo "✅ .env.local file created. Please update it with your Supabase credentials."
else
    echo "⚠️ .env.local already exists. Skipping creation."
fi

# Display next steps
echo ""
echo "✅ Setup complete! Next steps:"
echo ""
echo "1. Set up your Supabase project:"
echo "   - Go to https://supabase.io and create a new project"
echo "   - Save the Project URL and the anon public key"
echo "   - Navigate to Authentication → Providers and enable Email"
echo "   - Navigate to Authentication → URL Configuration and set the Site URL to http://localhost:3000"
echo ""
echo "2. Update your .env.local file with your Supabase credentials:"
echo "   NEXT_PUBLIC_SUPABASE_URL=YOUR_SUPABASE_PROJECT_URL"
echo "   NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY"
echo ""
echo "3. Start the development server:"
echo "   pnpm dev"
echo ""
echo "4. Open http://localhost:3000 in your browser"
echo ""
echo "🎉 Happy coding!"
