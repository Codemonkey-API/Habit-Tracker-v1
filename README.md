# 🏆 Habit Tracker & Productivity Suite

**High-Performance React Native Mobile App**

Built to  **track habits** ,  **celebrate wins** , and  **scale like a boss** . 🚀

---

## 🔒 Tech & Skills Used

| Skill / Tool                  | Badge Style                                                                                               |
| ----------------------------- | --------------------------------------------------------------------------------------------------------- |
| **React Native**        | `![React Native](https://img.shields.io/badge/React%20Native-18.x-blue?style=for-the-badge&logo=react)` |
| **TypeScript**          | `![TypeScript](https://img.shields.io/badge/TypeScript-4.9-blue?style=for-the-badge&logo=typescript)`   |
| **Expo SDK**            | `![Expo](https://img.shields.io/badge/Expo-54.0.0-lightgrey?style=for-the-badge)`                       |
| **Docker**              | `![Docker](https://img.shields.io/badge/Docker-Containerized-blue?style=for-the-badge&logo=docker)`     |
| **NativeWind**          | `![NativeWind](https://img.shields.io/badge/NativeWind-Tailwind-yellow?style=for-the-badge)`            |
| **EAS Build**           | `![EAS Build](https://img.shields.io/badge/EAS-Build-green?style=for-the-badge)`                        |
| **Confetti Animations** | `![Confetti](https://img.shields.io/badge/Confetti-Celebration-orange?style=for-the-badge)`             |
| **Persistent Storage**  | `![Storage](https://img.shields.io/badge/Storage-Persistent-purple?style=for-the-badge)`                |

---

## 🔒 Key Features

* **Habit Engine** : `useHabits.ts` handles UI ↔ storage like a pro
* **Backup System** : Export/import JSON, your habits stay safe 🔐
* **Settings & Theme** : Dark/Light mode toggle at your fingertips
* **Celebration Logic** : Confetti bursts for every completed habit 🎉

---

## 🔒 Dockerized Setup

<pre class="overflow-visible! px-0!" data-start="1763" data-end="1800"><div class="contain-inline-size rounded-2xl corner-superellipse/1.1 relative bg-token-sidebar-surface-primary"><div class="sticky top-[calc(var(--sticky-padding-top)+9*var(--spacing))]"><div class="absolute end-0 bottom-0 flex h-9 items-center pe-2"><div class="bg-token-bg-elevated-secondary text-token-text-secondary flex items-center gap-4 rounded-sm px-2 font-sans text-xs"></div></div></div><div class="overflow-y-auto p-4" dir="ltr"><code class="whitespace-pre! language-bash"><span><span>docker-compose up --build
</span></span></code></div></div></pre>

* Installs dependencies automatically
* Metro Bundler ports mapped
* **TypeScript errors? Gone.**

---

## 🔒 Project Structure

<pre class="overflow-visible! px-0!" data-start="1937" data-end="2193"><div class="contain-inline-size rounded-2xl corner-superellipse/1.1 relative bg-token-sidebar-surface-primary"><div class="sticky top-[calc(var(--sticky-padding-top)+9*var(--spacing))]"><div class="absolute end-0 bottom-0 flex h-9 items-center pe-2"><div class="bg-token-bg-elevated-secondary text-token-text-secondary flex items-center gap-4 rounded-sm px-2 font-sans text-xs"></div></div></div><div class="overflow-y-auto p-4" dir="ltr"><code class="whitespace-pre!"><span><span>├── app/           </span><span># Navigation</span><span>
├── components/    </span><span># UI: Lists, Modals, Headers</span><span>
├── hooks/         </span><span># useHabits, useBackup, useNotifications</span><span>
├── styles/        </span><span># Tailwind configs</span><span>
├── Dockerfile     </span><span># Env parity</span><span>
└── tsconfig.json  </span><span># Strict TypeScript</span><span>
</span></span></code></div></div></pre>
# Habit-Tracker-v1
