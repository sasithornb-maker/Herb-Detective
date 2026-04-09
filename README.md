# Herb Detective - Thai Herb Guessing Game

A fun and educational game to learn about Thai herbs.

## Deployment to Netlify

To deploy this project to Netlify via GitHub, follow these steps:

1. **Push to GitHub**:
   - Create a new repository on GitHub.
   - Push your code to the repository.

2. **Connect to Netlify**:
   - Log in to [Netlify](https://www.netlify.com/).
   - Click **"Add new site"** > **"Import an existing project"**.
   - Select **GitHub** and authorize Netlify.
   - Choose your `herb-detective` repository.

3. **Build Settings**:
   - Netlify should automatically detect the settings from `netlify.toml`:
     - **Build command**: `npm run build`
     - **Publish directory**: `dist`

4. **Environment Variables**:
   - Go to **Site settings** > **Environment variables**.
   - Add the following variable:
     - `GEMINI_API_KEY`: Your Google Gemini API Key.

5. **Deploy**:
   - Click **"Deploy site"**. Netlify will build and host your app.

## Local Development

```bash
npm install
npm run dev
```
