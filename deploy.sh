#!/bin/bash

echo "🚀 Deploying Store Rating App to Vercel..."

# Check if Vercel CLI is installed
if ! command -v vercel &> /dev/null; then
    echo "Installing Vercel CLI..."
    npm install -g vercel
fi

# Deploy frontend
echo "Deploying frontend to Vercel..."
cd frontend
vercel --prod

echo "✅ Frontend deployed!"
echo "📝 Don't forget to:"
echo "   1. Set VITE_API_URL in Vercel dashboard"
echo "   2. Deploy backend to Railway"
echo "   3. Update VITE_API_URL with Railway backend URL"