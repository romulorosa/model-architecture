# Setup Instructions for GitHub Pages Deployment

Follow these steps to deploy your Model Architecture Tradeoffs visualization to GitHub Pages.

## Step 1: Create the Project Structure

Create a new directory and set up the following file structure:

```
model-architecture/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── .gitignore
├── README.md
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css
│   └── components/
│       ├── ModelTradeoffGraph.jsx
│       └── ui/
│           └── slider.jsx
```

## Step 2: Copy All Files

Copy each file from the artifacts I've provided into the corresponding location in your project directory.

## Step 3: Initialize Git Repository

```bash
cd model-architecture
git init
git add .
git commit -m "Initial commit: Model Architecture Tradeoffs visualization"
```

## Step 4: Link to Your GitHub Repository

```bash
git remote add origin git@github.com:romulorosa/model-architecture.git
git branch -M main
git push -u origin main
```

## Step 5: Install Dependencies

```bash
npm install
```

## Step 6: Test Locally (Optional but Recommended)

```bash
npm run dev
```

Visit `http://localhost:5173` to verify everything works correctly.

## Step 7: Deploy to GitHub Pages

```bash
npm run deploy
```

This command will:
1. Build your project
2. Create a `gh-pages` branch
3. Push the built files to that branch

## Step 8: Enable GitHub Pages

1. Go to your repository on GitHub: https://github.com/romulorosa/model-architecture
2. Click on **Settings**
3. Scroll down to **Pages** (in the left sidebar)
4. Under **Source**, select:
   - Branch: `gh-pages`
   - Folder: `/ (root)`
5. Click **Save**

## Step 9: Wait and Visit

GitHub Pages usually takes 1-5 minutes to deploy. Once ready, your site will be available at:

**https://romulorosa.github.io/model-architecture**

## Troubleshooting

### If `npm run deploy` fails:

1. Make sure you've committed all changes:
   ```bash
   git add .
   git commit -m "Ready for deployment"
   ```

2. Ensure gh-pages is installed:
   ```bash
   npm install --save-dev gh-pages
   ```

3. Try building first to check for errors:
   ```bash
   npm run build
   ```

### If the page shows but looks broken:

Check that the `base` path in `vite.config.js` matches your repository name:
```javascript
base: '/model-architecture/',
```

### If you need to update the deployed site:

Simply run:
```bash
npm run deploy
```

The changes will be reflected within a few minutes.

## Custom Domain (Optional)

If you want to use a custom domain:

1. Add a `CNAME` file to your `public` folder with your domain
2. Configure DNS settings with your domain provider
3. Update GitHub Pages settings to use your custom domain

## Need Help?

- Check the GitHub Pages documentation: https://docs.github.com/en/pages
- Vite documentation: https://vitejs.dev/guide/
- React documentation: https://react.dev/

Happy deploying! 🚀
