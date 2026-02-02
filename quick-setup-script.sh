#!/bin/bash

# Quick Setup Script for Model Architecture Tradeoffs
# This script will create the project structure and set up the repository

echo "🚀 Setting up Model Architecture Tradeoffs project..."

# Create project directory
PROJECT_NAME="model-architecture"
echo "📁 Creating project directory: $PROJECT_NAME"

if [ -d "$PROJECT_NAME" ]; then
    echo "⚠️  Directory $PROJECT_NAME already exists. Please remove it or choose a different name."
    exit 1
fi

mkdir -p $PROJECT_NAME
cd $PROJECT_NAME

# Create directory structure
echo "📂 Creating directory structure..."
mkdir -p src/components/ui

# Initialize git
echo "🔧 Initializing git repository..."
git init

# Note to user
echo ""
echo "✅ Project structure created!"
echo ""
echo "📋 Next steps:"
echo "1. Copy all the artifact files into their respective locations:"
echo "   - Copy package.json to the root"
echo "   - Copy vite.config.js to the root"
echo "   - Copy tailwind.config.js to the root"
echo "   - Copy postcss.config.js to the root"
echo "   - Copy index.html to the root"
echo "   - Copy .gitignore to the root"
echo "   - Copy README.md to the root"
echo "   - Copy src/main.jsx to src/"
echo "   - Copy src/App.jsx to src/"
echo "   - Copy src/index.css to src/"
echo "   - Copy src/components/ModelTradeoffGraph.jsx to src/components/"
echo "   - Copy src/components/ui/slider.jsx to src/components/ui/"
echo ""
echo "2. Install dependencies:"
echo "   npm install"
echo ""
echo "3. Test locally:"
echo "   npm run dev"
echo ""
echo "4. Link to GitHub:"
echo "   git remote add origin git@github.com:romulorosa/model-architecture.git"
echo "   git add ."
echo "   git commit -m 'Initial commit'"
echo "   git push -u origin main"
echo ""
echo "5. Deploy to GitHub Pages:"
echo "   npm run deploy"
echo ""
echo "📖 For detailed instructions, see SETUP_INSTRUCTIONS.md"
echo ""
echo "Happy coding! 🎉"
