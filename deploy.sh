#!/bin/bash

# DinoVentures Deployment Script
# This script helps you deploy the application to various platforms

echo "🦖 DinoVentures Video Player - Deployment Helper"
echo "================================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    echo "   Download from: https://nodejs.org/"
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "⚠️  Warning: Node.js 18+ is recommended (you have version $(node -v))"
fi

echo "✅ Node.js $(node -v) detected"
echo ""

# Menu
echo "Choose deployment platform:"
echo "1) Vercel (Recommended)"
echo "2) Netlify"
echo "3) Build for manual deployment"
echo "4) Exit"
echo ""
read -p "Enter your choice (1-4): " choice

case $choice in
    1)
        echo ""
        echo "🚀 Deploying to Vercel..."
        echo ""
        
        # Check if vercel is installed
        if ! command -v vercel &> /dev/null; then
            echo "📦 Installing Vercel CLI..."
            npm install -g vercel
        fi
        
        echo "🔑 Logging in to Vercel..."
        vercel login
        
        echo "🚀 Deploying..."
        vercel --prod
        
        echo ""
        echo "✅ Deployment complete!"
        ;;
        
    2)
        echo ""
        echo "🚀 Deploying to Netlify..."
        echo ""
        
        # Check if netlify is installed
        if ! command -v netlify &> /dev/null; then
            echo "📦 Installing Netlify CLI..."
            npm install -g netlify-cli
        fi
        
        echo "📦 Building project..."
        npm run build
        
        echo "🔑 Logging in to Netlify..."
        netlify login
        
        echo "🚀 Deploying..."
        netlify deploy --prod --dir=dist
        
        echo ""
        echo "✅ Deployment complete!"
        ;;
        
    3)
        echo ""
        echo "📦 Building project for manual deployment..."
        echo ""
        
        npm run build
        
        echo ""
        echo "✅ Build complete!"
        echo "📁 Build files are in the 'dist' folder"
        echo ""
        echo "Upload the contents of the 'dist' folder to:"
        echo "  - Any static hosting service"
        echo "  - FTP/SFTP server"
        echo "  - AWS S3"
        echo "  - GitHub Pages"
        echo "  - etc."
        ;;
        
    4)
        echo "👋 Goodbye!"
        exit 0
        ;;
        
    *)
        echo "❌ Invalid choice. Please run the script again."
        exit 1
        ;;
esac

echo ""
echo "📚 For more deployment options, see DEPLOYMENT.md"
echo ""
