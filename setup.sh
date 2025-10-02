#!/bin/bash

echo "🏦 Banking Web Application Setup"
echo "=================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null
then
    echo "❌ Node.js is not installed. Please install Node.js first."
    echo "Visit: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js found: $(node --version)"

# Check if MongoDB is installed
if ! command -v mongod &> /dev/null
then
    echo "⚠️  MongoDB not found in PATH. Please make sure MongoDB is installed."
    echo "macOS: brew install mongodb-community"
    echo "Visit: https://www.mongodb.com/docs/manual/installation/"
else
    echo "✅ MongoDB found"
fi

echo ""
echo "📦 Installing backend dependencies..."
cd backend

if npm install; then
    echo "✅ Backend dependencies installed successfully"
else
    echo "❌ Failed to install backend dependencies"
    exit 1
fi

cd ..

echo ""
echo "🎉 Setup complete!"
echo ""
echo "Next steps:"
echo "1. Make sure MongoDB is running:"
echo "   brew services start mongodb-community"
echo ""
echo "2. Start the backend server:"
echo "   cd backend && npm run dev"
echo ""
echo "3. Open frontend/index.html in your browser"
echo ""
echo "📖 Read README.md or QUICKSTART.md for detailed instructions"
echo ""
