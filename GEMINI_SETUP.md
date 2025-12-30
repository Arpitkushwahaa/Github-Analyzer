# 🔑 Get Your Free Google Gemini API Key

## Step 1: Get Your API Key (FREE!)

1. Go to: **https://aistudio.google.com/app/apikey**
2. Sign in with your Google account
3. Click **"Create API Key"**
4. Copy the key (starts with `AIza...`)

## Step 2: Add to .env File

Open your `.env` file and replace the placeholder:

```bash
VITE_GEMINI_API_KEY=AIzaYourActualKeyHere
```

## Step 3: Restart Server

```bash
npm run dev
```

## Step 4: Test It!

1. Go to http://localhost:5173
2. Search for a GitHub user (try: `gaearon`)
3. Click "Analyze Profile"
4. See AI insights appear!

## Free Tier Limits

Google Gemini Free Tier:
- ✅ **15 requests per minute**
- ✅ **1,500 requests per day**
- ✅ **1 million requests per month**
- ✅ **Completely FREE** (no credit card needed!)

This is MORE than enough for development and testing!

## Why Gemini Instead of OpenAI?

| Feature | Google Gemini | OpenAI GPT-4 |
|---------|--------------|--------------|
| Free Tier | ✅ Yes | ❌ No |
| Credit Card | ❌ Not needed | ✅ Required |
| Rate Limit | 15/min | Paid only |
| Quality | Excellent | Excellent |

## Troubleshooting

**"API key not configured"**
- Make sure `.env` file exists in root directory
- Check the key starts with `AIza`
- Restart the dev server

**"Invalid API key"**
- Regenerate key at https://aistudio.google.com/app/apikey
- Make sure you copied the entire key
- No spaces before/after the key

---

**That's it!** Google Gemini is free and works great for this project! 🎉
