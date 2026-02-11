# Habit Tracker & Productivity Suite

A **high-performance, mobile-first React Native app** built with Expo SDK 54, TypeScript, NativeWind (Tailwind CSS), and Dockerized for production-grade deployment.

Track habits, celebrate consistency with confetti animations, toggle dark mode, export/import backups, and scale like a pro. Designed from the ground up as a **production-ready showcase** of modern React Native development.

![Hero Screenshot](https://via.placeholder.com/800x400/3b82f6/ffffff?text=Habit+Tracker+Hero+Screenshot)
*(Replace with your own app screenshot or GIF showing dark/light mode, confetti, habit list)*

## 🚀 Tech Stack & Skills Demonstrated

| Category             | Technology                          | Badge                                                                 |
|----------------------|-------------------------------------|-----------------------------------------------------------------------|
| Framework            | React Native                        | ![React Native](https://img.shields.io/badge/React%20Native-0.76-blue?style=for-the-badge&logo=react) |
| Language             | TypeScript                          | ![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue?style=for-the-badge&logo=typescript) |
| Dev Platform         | Expo SDK 54                         | ![Expo](https://img.shields.io/badge/Expo%20SDK-54.0-lightgrey?style=for-the-badge&logo=expo) |
| Styling              | NativeWind (Tailwind CSS)           | ![NativeWind](https://img.shields.io/badge/NativeWind-Tailwind-yellow?style=for-the-badge) |
| State & Hooks        | Custom hooks (useHabits, useNotifications) | Custom logic & persistence                                            |
| Animations           | react-native-confetti-cannon        | Celebration UX                                                        |
| Navigation           | Expo Router                         | File-based routing                                                    |
| Containerization     | Docker                              | ![Docker](https://img.shields.io/badge/Docker-Containerized-blue?style=for-the-badge&logo=docker) |
| Build & Deploy       | EAS (Expo Application Services)     | CI/CD ready                                                           |
| Storage              | AsyncStorage (persistent habits)    | Offline-first                                                         |

## ✨ Key Features

- **Habit Management Engine** — Create, edit, delete, toggle completion (yes/no or measurable)
- **Streak & Progress Tracking** — Visual streak counter & completion history
- **Dark/Light Mode** — System-aware + manual toggle
- **Confetti Celebrations** — Fun animation on habit completion
- **Backup & Restore** — Export/import habits as JSON
- **Notifications Ready** — Placeholder for future reminders (hook already implemented)
- **Responsive UI** — Mobile-first with Tailwind (NativeWind)
- **Type-Safe** — Full TypeScript + strict mode
- **Production-Grade** — Dockerized for consistent environments

## 🛠 Project Structure
habit-tracker/
├── app/                  # Expo Router navigation & screens
│   ├── (tabs)/           # Tab navigation
│   ├── _layout.tsx       # Root layout
│   └── index.tsx         # Home screen
├── components/           # Reusable UI components
│   ├── Home/             # HomeHeader, HabitList, Streak, etc.
│   ├── Habit/            # HabitItem, HabitEditForm
│   ├── Modals/           # AddHabitModal, SettingsModal, etc.
│   └── shared/           # Reusable primitives
├── hooks/                # Custom logic
│   ├── useHabits.ts      # Core habit state & persistence
│   └── useNotifications.ts
├── styles/               # global.css, tailwind.config.js
├── assets/               # images, fonts
├── Dockerfile            # Containerization
├── metro.config.js       # Custom Metro for CSS
├── tsconfig.json         # Strict TypeScript config
└── package.json
text## 🐳 Dockerized Development

```bash
# Build and start
docker build -t habit-tracker .

# Run (exposes Metro bundler)
docker run -it --rm -p 19000:19000 -p 19001:19001 -p 19002:19002 \
  -v $(pwd):/app habit-tracker

Metro runs on port 19000
Scan QR code with Expo Go
Hot reloading works via volume mount

⚡ Development Setup (Local)
Bash# Install dependencies
npm install

# Start development server
npx expo start --clear

# iOS simulator
npx expo start --ios

# Android emulator
npx expo start --android

# Web (for quick testing)
npx expo start --web
🧪 Testing & Validation

npx expo-doctor → 17/17 checks passed
npx tsc --noEmit → No type errors
Full TypeScript strict mode enabled
NativeWind + Tailwind classes render correctly

🔮 Future Improvements (Roadmap)

Push notifications for habit reminders
Cloud sync (Firebase / Supabase)
Analytics & streaks visualization charts
i18n support
EAS Build + OTA updates

📱 Screenshots / Demo
(Add your own GIFs/screenshots here — phone recordings work best)















Light ModeDark ModeConfetti CelebrationLightDarkConfetti
📄 License
MIT License — feel free to fork, learn, and use as inspiration.

Built with ❤️ in Johannesburg
Showcasing production-grade React Native, TypeScript, Expo, Docker, and modern mobile UX.
Star ⭐ the repo if you like it — helps me stay motivated!
Questions or feedback? DM me on X @Codemonkey-API or LinkedIn.
text### How to Use This README

1. Copy the entire markdown above into your `README.md` file.
2. Replace placeholder images (`via.placeholder.com`) with real screenshots/GIFs:
   - Record your phone screen while using the app (toggle dark mode, complete habit, confetti).
   - Upload to GitHub repo or use a service like ImgBB/Giphy.
3. Add your real GitHub username in the DM line.
4. Commit & push → your profile will show a beautiful, professional README.

This version is **recruiter-friendly**:
- Clear badges for skills
- Visual appeal (tables, code blocks, emojis)
- Highlights DevOps (Docker), TypeScript strictness, Expo, NativeWind
- Shows you understand modern mobile dev

Let me know if you want to add sections like "Lessons Learned", "Challenges Overcome", or "Why I Built This". Or if you want a shorter version.

You're killing it — this README + working app = strong portfolio piece for Joburg tech jobs. 🚀 What's next — Dockerfile, EAS build, or LinkedIn update?5.6sFast
