# Deploying to Vercel

You can deploy this portfolio to Vercel in two main ways.

## Option 1: Drag & Drop (Easiest)
1. Run `npm run build` in your terminal to create the `dist` folder.
2. Go to [Vercel Dashboard](https://vercel.com/dashboard).
3. Click **Add New > Project**.
4. Drag and drop the `dist` folder from your project directory into the Vercel window.
5. Vercel will deploy it instantly.

## Option 2: Using Git & GitHub (Recommended)
This method automatically updates your site when you push code changes.

1. **Initialize Git** (if you haven't already):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. **Push to GitHub**:
   - Create a new repository on GitHub.
   - Run the commands GitHub shows you (e.g., `git remote add origin ...` and `git push ...`).

3. **Connect to Vercel**:
   - Go to [Vercel Dashboard](https://vercel.com/dashboard).
   - Click **Add New > Project**.
   - Select **Import Git Repository**.
   - Choose your repository.
   - Framework Preset should automatically detect **Vite**.
   - Click **Deploy**.

## Option 3: Vercel CLI
If you have the Vercel CLI installed:
1. Run `npx vercel` in your terminal.
2. Follow the login and prompt instructions.
