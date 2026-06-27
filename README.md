# ShopEase React Native Client

![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-1B1F23?style=for-the-badge&logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)

originally a collaborative SwiftUI project; this is a React Native rebuild of the client demonstrating cross-platform mobile development; backend, database, and AI services unchanged.

Original Reference: [manasjiw26/Ecommerce-IOS](https://github.com/amayiip/Ecommerce-IOS) (Forked to this account).

## Architecture

```mermaid
graph TD
    Client[React Native App] <-->|REST / JSON| Backend[Express Backend]
    Backend <-->|SQL / Auth| DB[Supabase Database]
    Backend <-->|Payments| RZ[Razorpay API]
    Backend <-->|AI Search / Chat| AI[Gemini / Groq LLMs]
    
    subgraph Mobile App Features
        Auth[Supabase Auth]
        Store[Zustand Stores]
        API[React Query / Axios]
        Nav[React Navigation]
    end
    
    Client --> Auth
    Client --> Store
    Client --> API
    Client --> Nav
```

> **Note:** Razorpay integration is configured in **TEST mode only** for this portfolio demo; no real transactions take place.

## Features
- **Authentication**: Email/password powered by Supabase.
- **Product Discovery**: Browse products, view details, and check stock.
- **AI Visual Search**: Upload or take a photo to find visually similar items using CLIP embeddings.
- **AI Shopping Assistant**: Ask questions and get conversational recommendations.
- **Checkout**: End-to-end payment flow using Razorpay native modules.
- **Registry/Wishlist**: Save items for later.

## Setup Instructions

Because this app utilizes the `react-native-razorpay` native module, **Expo Go will not work**. You must build a custom native client.

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Environment Variables**:
   Create a `.env` file in the root based on your Supabase and Razorpay configuration:
   ```env
   EXPO_PUBLIC_SUPABASE_URL=your_supabase_url
   EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   EXPO_PUBLIC_API_BASE_URL=http://localhost:3000
   EXPO_PUBLIC_RAZORPAY_KEY_ID=rzp_test_yourkey
   ```

3. **Prebuild Native Projects**:
   ```bash
   npx expo prebuild --clean
   ```

4. **Run on Android/iOS**:
   ```bash
   npm run android
   # OR
   npm run ios
   ```
