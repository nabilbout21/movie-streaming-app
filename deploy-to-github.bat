@echo off
echo ========================================
echo   GitHub Pages Deployment Setup
echo ========================================
echo.
echo Step 1: Configure Git (First Time Only)
echo ----------------------------------------
echo.
set /p email="Enter your GitHub email: "
set /p name="Enter your name: "
echo.
git config --global user.email "%email%"
git config --global user.name "%name%"
echo.
echo ✓ Git configured successfully!
echo.
echo Step 2: Commit Your Files
echo ----------------------------------------
git commit -m "Initial commit - Client-side movie streaming app with CPA integration"
echo.
echo ✓ Files committed!
echo.
echo Step 3: Next Steps
echo ----------------------------------------
echo.
echo 1. Create a new repository on GitHub:
echo    - Go to https://github.com/new
echo    - Name it (e.g., movie-streaming-app)
echo    - Make it PUBLIC
echo    - DO NOT initialize with README
echo    - Click "Create repository"
echo.
echo 2. Copy the repository URL from GitHub
echo.
echo 3. Run these commands (replace YOUR_REPO_URL):
echo.
echo    git remote add origin YOUR_REPO_URL
echo    git branch -M main
echo    git push -u origin main
echo.
echo 4. Enable GitHub Pages:
echo    - Go to repository Settings
echo    - Click "Pages" in sidebar
echo    - Select branch "main" and folder "/ (root)"
echo    - Click Save
echo.
echo Your site will be live at:
echo https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/
echo.
pause
