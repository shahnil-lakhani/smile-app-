# Smile Social App 📸

![React](https://img.shields.io/badge/React-20232a?style=for-the-badge&logo=react&logoColor=61dafb)
![Firebase](https://img.shields.io/badge/Firebase-039BE5?style=for-the-badge&logo=Firebase&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)

A real-time social photo sharing application built for the modern web. Users can capture smiles using their device's camera, receive an AI-simulated "Smile Score," and instantly share their moments to a live, global feed.

**[🌐 View Live Demo](#)** *(Add your Netlify link here)*

## ✨ Key Features

-   **📸 Instant Capture:** Seamless integration with the browser's MediaDevices API for high-quality webcam access.
-   **⚡ Real-Time Feed:** Powered by **Firebase Firestore**, new posts appear instantly on all connected devices without refreshing (WebSocket capabilities).
-   **🤖 Smile Algorithm:** Custom logic to analyze and score captures (1-5 scale) with gamified rewards.
-   **🛡️ Admin Moderation:** Hidden "Super User" mode allowing administrators to moderate content directly from the UI.
-   **📱 Responsive Design:** Fully adaptive UI that works beautifully on Desktop, Tablet, and Mobile.

## 🛠️ Technology Stack

-   **Frontend Framework:** React.js (v18) + Vite
-   **Backend-as-a-Service:** Google Firebase (Firestore Database)
-   **Styling:** Modern CSS3 (Variables, Flexbox, Grid)
-   **Deployment:** Netlify / CI/CD Pipeline

## 🚀 Getting Started Locally

This project is open-source and easy to set up.

### Prerequisites

-   Node.js (v18 or higher)
-   npm or yarn

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/shahnil-lakhani/smile-app-.git
    cd smile-app-
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Configure Firebase**
    *   Create a project at [Firebase Console](https://console.firebase.google.com).
    *   Create a "Web App" and copy the config object.
    *   Paste your keys into `src/firebase.js`.

4.  **Run Development Server**
    ```bash
    npm run dev
    ```
    Visit `http://localhost:5173` to view the app.

## 🔒 Admin Access

To access moderation tools:
1.  Click the header title **"Shahnil Lakhani"**.
2.  Enter the administrator password.
3.  Delete controls will appear on all user posts.

---

*Built with ❤️ by Shahnil Lakhani via UTD Software Engineering.*
