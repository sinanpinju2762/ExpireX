# ExpireX 📦

A fully offline React Native mobile app for tracking supermarket product expiry dates.

Built for **Musafir**, a supermarket worker in Saudi Arabia who needed a simple, reliable way to track hundreds of products with zero internet connectivity.

---

## 📱 Screenshots

| Splash                              | Dashboard                                 | Product List                            | Add Product                   | Settings                                |
| ----------------------------------- | ----------------------------------------- | --------------------------------------- | ----------------------------- | --------------------------------------- |
| ![Splash](./screenshots/splash.png) | ![Dashboard](./screenshots/dashboard.png) | ![Products](./screenshots/products.png) | ![Add](./screenshots/add.png) | ![Settings](./screenshots/settings.png) |

---

## ✨ Features

- 🔒 Offline PIN authentication — no login required
- 📦 Add products manually or via barcode scanner
- ⏰ Expiry date tracking with color-coded status badges
- 🔔 Local push notifications for expiring products
- 🗄️ 100% offline SQLite database — works without internet
- 🎨 Warm cream & brown UI design system

---

## 🛠️ Tech Stack

| Technology          | Purpose                  |
| ------------------- | ------------------------ |
| React Native + Expo | Mobile framework         |
| expo-sqlite         | Offline local database   |
| expo-notifications  | Local push notifications |
| expo-camera         | Barcode scanner          |
| AsyncStorage        | User preferences & PIN   |
| TypeScript          | Type safety              |

---

## 🚀 Getting Started

### Prerequisites

- Node.js v18+
- Expo Go app on your phone
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/sinanpinju2762/ExpireX.git

# Navigate to project
cd ExpireX

# Install dependencies
npm install

# Start the development server
npx expo start
```

Then scan the QR code with Expo Go on your phone.

---

## 📁 Project Structure

ExpireX/

├── app/

│ ├── index.tsx # Splash screen

│ ├── \_layout.tsx # Root layout

│ ├── database/

│ │ └── database.ts # SQLite setup

│ └── screens/

│ ├── OnboardingScreen.tsx

│ ├── SetPinScreen.tsx

│ ├── PinScreen.tsx

│ ├── DashboardScreen.tsx

│ ├── AddProductScreen.tsx

│ ├── ProductListScreen.tsx

│ └── SettingsScreen.tsx

---

## 🎨 Design System

| Element        | Color                  |
| -------------- | ---------------------- |
| Background     | `#F5F0E8` Warm Cream   |
| Header         | `#2C1810` Deep Brown   |
| Primary        | `#8B4513` Saddle Brown |
| Text Primary   | `#2C1810`              |
| Text Secondary | `#8B7355`              |
| Urgent Badge   | `#E53935` Red          |
| Warning Badge  | `#F57C00` Orange       |
| Safe Badge     | `#2E7D32` Green        |

---

## 👨‍💻 Developer

**Mohammed Sinan A K**
Full Stack Developer | React · Node.js · Express.js · MongoDB

- 🔗 [LinkedIn](https://www.linkedin.com/in/sinanpinju)
- 💻 [GitHub](https://github.com/sinanpinju2762)

---

## 📌 Status

🚧 Active Development — UI complete, bug fixes in progress.

---

_Built with ❤️ for Musafir_
