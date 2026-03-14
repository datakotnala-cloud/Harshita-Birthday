@echo off
echo 🚀 Deploying Harshita Birthday Website...
echo.

echo 📦 Building frontend...
cd frontend
call npm run build
if %errorlevel% neq 0 (
    echo ❌ Build failed!
    exit /b 1
)
cd ..

echo ✅ Build successful!
echo.
echo 🌐 Ready to deploy!
echo.
echo Next steps:
echo 1. For Vercel: Run 'vercel' in the project root
echo 2. For Netlify: Drag the 'frontend/dist' folder to netlify.com
echo 3. Don't forget to deploy the backend separately
echo.
echo Your website is ready to share! 💕