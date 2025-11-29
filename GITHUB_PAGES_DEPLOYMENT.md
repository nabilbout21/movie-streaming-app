# 🚀 Deploying to GitHub Pages

This guide will help you deploy your movie streaming app to GitHub Pages for free hosting.

## Prerequisites

- Git installed on your computer
- A GitHub account
- Your project files ready

## Step-by-Step Deployment Guide

### 1. Initialize Git Repository (if not already done)

Open your terminal in the project directory and run:

```bash
cd "c:\Users\Nabil\Desktop\RE_SKINNING_CPA_Movie_Streaming_and_Download_Landing_Page_TMDB_API\js_app"
git init
```

### 2. Create a New Repository on GitHub

1. Go to [GitHub](https://github.com)
2. Click the **"+"** icon in the top right
3. Select **"New repository"**
4. Name your repository (e.g., `movie-streaming-app`)
5. Choose **Public** (required for free GitHub Pages)
6. **DO NOT** initialize with README, .gitignore, or license
7. Click **"Create repository"**

### 3. Add Files to Git

```bash
# Add all files
git add .

# Commit the files
git commit -m "Initial commit - Client-side movie streaming app"
```

### 4. Connect to GitHub Repository

Replace `YOUR_USERNAME` and `YOUR_REPO_NAME` with your actual GitHub username and repository name:

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

### 5. Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **"Settings"** tab
3. Scroll down to **"Pages"** in the left sidebar
4. Under **"Source"**, select **"Deploy from a branch"**
5. Under **"Branch"**, select **"main"** and **"/ (root)"**
6. Click **"Save"**

### 6. Wait for Deployment

- GitHub will automatically deploy your site
- This usually takes 1-3 minutes
- Your site will be available at: `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/`

## Important Notes for GitHub Pages

### File Paths
The `index.html` has been updated with relative paths (`./ ` instead of `/`) to work correctly on GitHub Pages.

### Custom Domain (Optional)
If you want to use a custom domain:
1. Add a `CNAME` file with your domain name
2. Configure DNS settings with your domain provider
3. Update GitHub Pages settings to use your custom domain

### HTTPS
GitHub Pages automatically provides HTTPS for your site.

## Updating Your Site

Whenever you make changes:

```bash
git add .
git commit -m "Description of changes"
git push
```

GitHub Pages will automatically redeploy your site within a few minutes.

## Troubleshooting

### Site Not Loading
- Check that GitHub Pages is enabled in repository settings
- Verify the branch and folder are set correctly
- Wait a few minutes for deployment to complete

### 404 Errors
- Make sure `index.html` is in the root directory
- Check that all file paths use relative paths (`./` not `/`)

### API Issues
- TMDB API calls work directly from the browser
- Make sure your API key is valid
- Check browser console for any CORS errors

## Alternative: Deploy to Netlify

If you prefer Netlify:

1. Go to [Netlify](https://www.netlify.com/)
2. Drag and drop your project folder
3. Your site will be live instantly!

## Alternative: Deploy to Vercel

For Vercel deployment:

```bash
npx vercel --prod
```

Follow the prompts to deploy.

## Files to Deploy

Make sure these files are in your repository:

✅ **Required:**
- `index.html`
- `app.js`
- `router.js`
- `api.js`
- `config.js`
- `styles.css`
- `public/` folder (with all CSS, images, etc.)

❌ **Not Required (can be excluded):**
- `node_modules/`
- `.next/`
- `app/` (old Next.js folder)
- `components/` (old React components)
- `lib/` (old server-side code)
- `package.json`, `package-lock.json`
- TypeScript config files

## Security Note

⚠️ **Important:** Your TMDB API key is visible in `config.js`. For production:
- Consider using environment variables
- Or implement a simple backend proxy
- Or use TMDB's public API endpoints that don't require authentication

## Your Live URL

After deployment, your app will be accessible at:

```
https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/
```

Share this URL with anyone to access your movie streaming app! 🎉

---

## Quick Commands Reference

```bash
# Initialize repository
git init

# Add files
git add .

# Commit
git commit -m "Your message"

# Add remote
git remote add origin https://github.com/USERNAME/REPO.git

# Push to GitHub
git push -u origin main

# Update after changes
git add .
git commit -m "Update"
git push
```

---

**Need Help?** Check the [GitHub Pages documentation](https://docs.github.com/en/pages)
