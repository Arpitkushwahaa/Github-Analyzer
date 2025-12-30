# GitHub Profile Analyzer

A React + TypeScript application that uses **AI (LLM)** to intelligently analyze GitHub profiles against ideal candidate criteria.

## ✨ Features

- 🔍 **GitHub Profile Search**: Enter any GitHub username to fetch their public profile
- 🤖 **AI-Powered Analysis**: Uses GPT-4 for intelligent, context-aware candidate evaluation
- 📊 **Detailed Scoring**: Both rule-based and AI analysis with visual breakdowns
- 🎯 **Smart Matching**: Analyzes repositories, languages, topics, and bio information
- 📈 **Visual Reports**: Color-coded results with detailed insights
- 💡 **Strengths & Weaknesses**: AI identifies key strengths and improvement areas
- ⚡ **Real-time Analysis**: Instant feedback on candidate suitability

## 🛠 Tech Stack

- **React 18**: Modern UI library
- **TypeScript**: Type-safe development
- **Vite**: Lightning-fast build tool
- **Tailwind CSS**: Utility-first styling
- **OpenAI GPT-4**: AI-powered analysis
- **GitHub REST API**: Profile and repository data

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ and npm/yarn/pnpm
- OpenAI API Key ([Get one here](https://platform.openai.com/api-keys))

### Installation

1. **Clone and install dependencies:**
```bash
npm install
```

2. **Set up environment variables:**

Create a `.env` file in the root directory:
```bash
VITE_OPENAI_API_KEY=sk-your-openai-api-key-here
```

Or copy from the example:
```bash
cp .env.example .env
# Then edit .env and add your API key
```

3. **Start the development server:**
```bash
npm run dev
```

4. **Open your browser** and navigate to `http://localhost:5173`

## 📖 Usage

1. **Enter a GitHub username** in the search box (e.g., "octocat")
2. **Review the profile** that appears with user information
3. **Customize criteria** (optional) - Modify the ideal candidate requirements:
   - Must Have Skills
   - Nice to Have Skills
   - Soft Skills
4. **Click "Analyze Profile"** to run AI + rule-based comparison
5. **View AI insights** including:
   - Executive summary
   - Key strengths and weaknesses
   - Detailed analysis paragraphs
   - AI recommendation with confidence score
6. **Review technical scoring** for must-have, nice-to-have, and soft skills

## 🎯 Default Ideal Candidate Profile

The application comes with a preset ideal candidate profile for a Senior Frontend Engineer:

- **Must Have**: React, TypeScript, Tailwind CSS
- **Nice to Have**: AI/LLM integration experience, Open Source contributions
- **Soft Skills**: Clear documentation and communication

## 🧠 How The AI Analysis Works

### Dual Analysis System:

1. **Rule-Based Analysis** (Traditional):
   - Keyword matching in repos, bio, topics
   - Heuristic scoring based on metrics
   - Weighted percentage calculations

2. **LLM-Powered Analysis** (AI):
   - Semantic understanding of projects and code
   - Context-aware evaluation of experience level
   - Natural language insights on fit
   - Holistic assessment of soft skills
   - Confidence scoring

The system provides both perspectives for a comprehensive evaluation.

## 🔐 API Keys and Security

- **OpenAI API Key**: Required for AI analysis
  - Get your key at [OpenAI Platform](https://platform.openai.com/api-keys)
  - Stored in `.env` file (not committed to git)
  - Uses GPT-4o-mini model for cost-effective analysis

- **GitHub API**: No auth required (60 requests/hour)
  - For higher limits, add GitHub personal access token

**Important**: Never commit your `.env` file. It's already in `.gitignore`.

## 💰 Cost Considerations

Using GPT-4o-mini, typical costs per analysis:
- ~1000-2000 tokens per request
- Approximately $0.001-0.003 per analysis
- Very affordable for production use
🚀 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🔮 Future Enhancements

- Support for multiple LLM providers (Anthropic, Gemini, local models)
- Batch profile analysis
- Save and compare multiple candidates
- Export analysis reports as PDF
- More detailed commit activity analysis
- Team collaboration features
- Custom evaluation criteria templates

## 📝 Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_OPENAI_API_KEY` | Yes | Your OpenAI API key for GPT-4 analysis |

## 🐛 Troubleshooting

**"OpenAI API key not configured"**
- Make sure you created a `.env` file in the root directory
- Add `VITE_OPENAI_API_KEY=sk-...` with your actual API key
- Restart the dev server after adding the key

**Rate limits**
- OpenAI: Depends on your account tier
- GitHub: 60 requests/hour (unauthenticated)

## 📄 License

MIT

## 👨‍💻 Author

Built with ❤️ using React, TypeScript, Tailwind CSS, and OpenAI GPT-4
## API Usage

This app uses the GitHub REST API without authentication, which has a rate limit of 60 requests per hour per IP. For higher limits, you can add a GitHub personal access token.

## Future Enhancements

- GitHub authentication for higher API limits
- Save and compare multiple profiles
- Export analysis reports as PDF
- More detailed commit activity analysis
- Team collaboration features

## License

MIT

## Author

Built with ❤️ using React, TypeScript, and Tailwind CSS
