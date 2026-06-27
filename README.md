# ShopEase AI React Native

ShopEase is an intelligent, AI-powered e-commerce application. This repository contains the **React Native (Expo)** client, migrated and rewritten from the ground up to achieve full feature parity with the original iOS application.

*Attribution: This project is a migration and extension of the original iOS concept found at [manasjiw26/Ecommerce-IOS](https://github.com/manasjiw26/Ecommerce-IOS).*

## ✨ Features

- **Context-Aware AI Chatbot**: A global AI bubble that tracks your in-app context (the exact product you are looking at, items in your cart) and seamlessly answers questions like "Does this come in blue?" without needing manual context.
- **Advanced Visual Search (Dual-Mode)**: Find products by taking a photo! Features two modes:
  - **Object Mode**: Detects specific items and finds similar products.
  - **Aesthetic/Vibe Mode**: Extracts dominant colors and matches the overall mood of the image.
- **Cart Coach & Occasion Detection**: As you add items to your cart, the AI automatically scores your cart's coherency and predicts the event you are shopping for.
- **Smart Registries**: Create and manage registries (Weddings, Baby Showers, etc.). Share with friends and pool contributions for high-value items.
- **Intelligent Recommendations**: "Pair It With" carousel that dynamically cross-sells complementary products.
- **Order History**: Track past purchases in an elegant timeline view.

## 🛠 Tech Stack

- **Framework**: React Native (Expo)
- **Language**: TypeScript
- **State Management**: Zustand (Global state, AI context) & React Query (Server state)
- **Styling**: React Native StyleSheet (Vanilla)
- **Backend Communication**: Axios (REST APIs) & Supabase (Auth)

## 🚀 Getting Started

### 1. Prerequisites
- Node.js (v18+)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- A running backend server (Node.js/Express) and Supabase project.

### 2. Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/amayiip/shopease_rn.git
cd shopease_rn
npm install
```

### 3. Environment Variables

Create a `.env` file in the root of the project and populate it with your actual keys:

```env
EXPO_PUBLIC_SUPABASE_URL=https://your-supabase-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
EXPO_PUBLIC_API_BASE_URL=https://your-shopease-backend.onrender.com
EXPO_PUBLIC_RAZORPAY_KEY_ID=your-razorpay-key
```

### 4. Run the App

Start the Expo development server:

```bash
npx expo start
```

- Press **`a`** to open on an Android Emulator.
- Press **`i`** to open on an iOS Simulator (macOS only).
- Scan the QR code with the **Expo Go** app on your physical device.

## 📸 Screenshots

*(Add screenshots of the AI Bubble, Visual Search, and Cart Coach here!)*

## 📄 License

This project is licensed under the MIT License.
