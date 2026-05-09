# Sourab Datta Portfolio - Digital Marketing Expert

A modern, highly animated portfolio website built for Sourab Datta, a freelance digital marketing expert.

## Tech Stack
- **React.js** (v19)
- **Vite** (Build tool)
- **Tailwind CSS** (Styling)
- **Framer Motion** (Animations)
- **Lucide React** (Icons)

## Features
- **Typing Animation**: Dynamic hero section text.
- **Scroll Revelations**: Sections animate in as you scroll.
- **Interactive Stats**: Counting numbers for social proof.
- **Service Cards**: Hover-responsive cards for YouTube Growth, Website SEO, and Local SEO.
- **Responsive Design**: Optimized for Mobile, Tablet, and Desktop.
- **Dark Theme**: Professional slate/cyan aesthetic.

## Deployment to GitHub Pages

To deploy this project to GitHub Pages:

1. **Prerequisites**:
   - Ensure you have a GitHub account.
   - Install `gh-pages` package:
     ```bash
     npm install gh-pages --save-dev
     ```

2. **Configure `package.json`**:
   Add the following scripts:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```

3. **Verify `vite.config.ts`**:
   Ensure `base` is set to your repository name (this project is already configured with `/Sourab-Portfolio/`):
   ```typescript
   export default defineConfig({
     base: '/Sourab-Portfolio/',
     // ... rest of config
   })
   ```

4. **Deploy**:
   Run the following command:
   ```bash
   npm run deploy
   ```

5. **Final Step**:
   In your GitHub repository settings, go to **Pages** and ensure the source is set to the `gh-pages` branch.

## Live Preview
The application is ready for preview in the AI Studio environment.
