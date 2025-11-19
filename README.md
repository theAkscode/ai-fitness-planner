# 🏋️‍♂️ AI Fitness Planner

An intelligent fitness planning application that creates personalized workout routines, diet plans, and lifestyle recommendations using AI technology.

## ✨ Features

### 🎯 Core Features
- **Personalized Workout Plans** - AI-generated exercises based on your goals, fitness level, and available equipment
- **Custom Diet Plans** - Tailored meal plans with calorie and macro tracking
- **Lifestyle Recommendations** - Tips for hydration, sleep, recovery, and motivation
- **Responsive Design** - Works perfectly on desktop, tablet, and mobile devices

### 🚀 Advanced Features
- **Text-to-Speech** - Listen to your workout and diet plans
- **PDF Export** - Download your complete fitness plan as a PDF
- **Dark/Light Mode** - Toggle between themes for comfortable viewing
- **Local Storage** - Your plans are saved automatically and persist between sessions
- **Real-time Form Validation** - Comprehensive input validation with helpful error messages

### 📝 User Input Form
Collects comprehensive information including:
- Personal details (name, age, gender, height, weight)
- Fitness goals (weight loss, muscle gain, maintenance, endurance, strength)
- Fitness level (beginner, intermediate, advanced)
- Workout preferences (location, frequency, duration)
- Diet preferences (vegetarian, non-vegetarian, vegan, keto, paleo)
- Medical considerations (optional)

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [Shadcn/ui](https://ui.shadcn.com/) with [Radix UI](https://www.radix-ui.com/)
- **Form Handling**: [React Hook Form](https://react-hook-form.com/) with [Zod](https://zod.dev/) validation
- **AI API**: [OpenAI GPT-3.5 Turbo](https://openai.com/)
- **PDF Generation**: [jsPDF](https://github.com/parallax/jsPDF)
- **Theme Management**: [next-themes](https://github.com/pacocoursey/next-themes)
- **Icons**: [Lucide React](https://lucide.dev/)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/your-username/ai-fitness-planner.git
cd ai-fitness-planner
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
Create a `.env.local` file in the root directory:
```env
OPENAI_API_KEY=your_openai_api_key_here
```

4. **Run the development server**
```bash
npm run dev
```

5. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000)

## 📦 Build and Deploy

### Build for Production
```bash
npm run build
npm start
```

### Deploy on Vercel
The easiest way to deploy is using [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Import your repository on Vercel
3. Add your `OPENAI_API_KEY` environment variable in Vercel settings
4. Deploy!

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/ai-fitness-planner)

## 🎨 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── api/
│   │   └── generate-plan/  # AI API endpoint
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout with theme provider
│   └── page.tsx            # Main application page
├── components/
│   ├── ui/                 # Reusable UI components (Shadcn)
│   ├── FitnessForm.tsx     # Main input form
│   ├── FitnessResults.tsx  # Results display container
│   ├── WorkoutPlanView.tsx # Workout plan display
│   ├── DietPlanView.tsx    # Diet plan display
│   ├── LifestyleTipsView.tsx # Lifestyle tips display
│   └── ThemeToggle.tsx     # Dark/light mode toggle
├── lib/
│   ├── openai.ts           # OpenAI configuration
│   └── utils.ts            # Utility functions
└── types/
    └── index.ts            # TypeScript type definitions
```

## 🔧 Key Components

### FitnessForm
- Comprehensive form with validation
- Dynamic sliders for workout frequency and duration
- Responsive design with proper error handling

### AI API Route (`/api/generate-plan`)
- Processes user data and generates personalized plans
- Integrates with OpenAI GPT-3.5 Turbo
- Returns structured JSON responses

### FitnessResults
- Tabbed interface for workout, diet, and lifestyle plans
- Interactive features (PDF export, text-to-speech)
- Responsive grid layouts

## 🎯 Features in Detail

### 💪 Workout Plans
- Day-wise exercise routines
- Detailed exercise instructions
- Sets, reps, and rest periods
- Warm-up and cool-down routines
- Equipment-specific exercises

### 🍽️ Diet Plans
- Complete meal plans (breakfast, lunch, dinner, snacks)
- Calorie and macro tracking
- Dietary restriction compliance
- Detailed ingredient lists and preparation instructions

### 🧘 Lifestyle Tips
- Hydration recommendations
- Sleep optimization
- Recovery strategies
- Motivation techniques
- General wellness advice

### 🔊 Accessibility Features
- Text-to-speech for all plan content
- Keyboard navigation support
- High contrast mode support
- Screen reader compatibility

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [OpenAI](https://openai.com/) for providing the AI capabilities
- [Vercel](https://vercel.com/) for the hosting platform
- [Shadcn](https://ui.shadcn.com/) for the beautiful UI components
- The open-source community for the amazing tools and libraries

## 📞 Support

If you have any questions or need help:
- Open an issue on GitHub
- Check the [documentation](https://nextjs.org/docs)
- Join our community discussions

---

**Built with ❤️ using Next.js and AI technology**
