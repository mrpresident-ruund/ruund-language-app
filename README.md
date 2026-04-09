# Ruund Language Learning Platform

An interactive web application for learning and practicing the Ruund language — a Bantu language spoken in Central Africa.

## Features

- **Vocabulary Builder** — 50+ essential Ruund words across 5 categories
- **Grammar Mastery** — Verb conjugations and sentence structures
- **Real Conversations** — Authentic dialogue examples
- **Interactive Practice** — Quiz-based learning with instant feedback
- **Text-to-Speech** — Pronunciation guide for all words
- **Multi-Language Support** — English and French translations
- **Responsive Design** — Works on desktop, tablet, and mobile

## Tech Stack

- **Frontend Framework:** React 19
- **Styling:** Tailwind CSS 4
- **Routing:** Wouter
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Build Tool:** Vite
- **Package Manager:** pnpm

## Getting Started

### Prerequisites
- Node.js 18+
- pnpm (or npm/yarn)

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd ruund-language-app

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

The app will be available at `http://localhost:5173`

## Building for Production

```bash
# Build the production bundle
pnpm build

# Preview the production build
pnpm preview
```

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project" and select your repository
4. Vercel will automatically detect the Vite configuration
5. Click "Deploy"

Your app will be live at a URL like `https://ruund-language.vercel.app`

### Deploy to Netlify

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Select your repository
5. Set build command to `pnpm build`
6. Set publish directory to `dist`
7. Click "Deploy"

### Deploy to Railway

1. Push your code to GitHub
2. Go to [railway.app](https://railway.app)
3. Click "New Project" → "Deploy from GitHub"
4. Select your repository
5. Railway will auto-detect the configuration
6. Click "Deploy"

## Project Structure

```
ruund-language-app/
├── src/
│   ├── components/
│   │   └── Navigation.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Vocabulary.jsx
│   │   ├── Grammar.jsx
│   │   ├── Conversations.jsx
│   │   └── Practice.jsx
│   ├── data/
│   │   └── ruundData.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── vercel.json
└── package.json
```

## Learning Modules

### Vocabulary
Browse and learn Ruund words organized by category:
- Greetings
- Water-related terms
- Food
- Numbers (1-10)
- Verbs

### Grammar
Master language structure with:
- Verb conjugations (e.g., "to go")
- Sentence patterns
- Difficulty levels (Beginner, Intermediate, Advanced)

### Conversations
Learn from real dialogue examples:
- Context-based scenarios
- Speaker identification
- Pronunciation guides

### Practice
Test your knowledge with interactive quizzes:
- Vocabulary matching
- Number recognition
- Verb identification

## Features in Detail

### Text-to-Speech
Click the speaker icon on any word to hear the pronunciation. The app uses the browser's built-in speech synthesis API.

### Multi-Language Support
Toggle between English and French translations throughout the app.

### Responsive Design
The app is fully responsive and works seamlessly on:
- Desktop (1920px+)
- Tablet (768px - 1024px)
- Mobile (320px - 767px)

## Browser Support

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Contact & Support

For questions or suggestions, please open an issue on GitHub.

---

**Happy Learning! 🌍**
