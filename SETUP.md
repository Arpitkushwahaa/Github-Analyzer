# 🚀 Quick Setup Guide

## Step 1: Get Your OpenAI API Key

1. Go to [OpenAI Platform](https://platform.openai.com/api-keys)
2. Sign in or create an account
3. Click "Create new secret key"
4. Copy the key (starts with `sk-...`)

## Step 2: Configure Environment

Create a `.env` file in the project root:

```bash
VITE_OPENAI_API_KEY=sk-your-actual-api-key-here
```

**Important**: Replace `sk-your-actual-api-key-here` with your real API key!

## Step 3: Install & Run

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

## Step 4: Test the Application

1. Open http://localhost:5173 in your browser
2. Try searching for a GitHub user (e.g., "torvalds", "gaearon", "sindresorhus")
3. Click "Analyze Profile" to see the AI-powered analysis

## Example Users to Test

- `gaearon` - React core team member
- `sindresorhus` - Prolific open source contributor
- `torvalds` - Linux creator
- `kentcdodds` - Educator and developer
- `addyosmani` - Google Chrome engineer

## Troubleshooting

### "OpenAI API key not configured"

Make sure:
- You created a `.env` file (not `.env.txt`)
- The file is in the root directory (same level as `package.json`)
- You restarted the dev server after creating `.env`

### API Key Not Working

- Check if the key is valid on OpenAI platform
- Ensure you have credits/billing set up
- Verify there are no extra spaces in the `.env` file

### Build Errors

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

## Production Deployment

### Environment Variables on Vercel/Netlify

1. Go to project settings
2. Add environment variable:
   - Name: `VITE_OPENAI_API_KEY`
   - Value: Your OpenAI API key

### Build Command

```bash
npm run build
```

The built files will be in the `dist/` directory.

## Cost Management

- Each analysis costs ~$0.001-0.003
- Set usage limits in OpenAI dashboard
- Monitor usage at [OpenAI Usage](https://platform.openai.com/usage)

## Need Help?

Check the main [README.md](README.md) for more detailed information.
