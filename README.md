# FeedForward Rescue Platform

FeedForward is a comprehensive, multi-stakeholder food surplus management and redistribution platform designed to combat food waste. It connects food donors (restaurants, bakeries, individuals), receivers (NGOs, shelters), and volunteers (delivery personnel) in a unified, dynamic system.

## 🚀 Features

### 1. Donor Dashboard (`/dashboard`)
The "Donate" section provides an easy-to-use interface for listing surplus food:
- **Multiple Items:** Dynamically list multiple food items in a single donation session.
- **Granular Expiry Times:** Track expiry for raw ingredients and non-perishables by choosing either "Hours" or "Days".
- **Per-Item Verification:** Upload a distinct verification photo for *each* item in the donation, with instant local image preview.
- **Geolocation API:** Securely fetch and attach precise real-world GPS coordinates (latitude/longitude) to the donation via a "Grant Location Access" button.
- **Organization Tagging:** Attach an optional Donor Organization name.

### 2. Receiver Dashboard (`/receiver`)
A dedicated dashboard for NGOs and Shelters to monitor and claim available donations:
- **Live Feed:** Instantly view live donations posted by Donors.
- **Claim & Request:** Receivers can evaluate incoming donations (viewing items, donor location, and expiry) and click "Claim & Request Delivery".
- **Impact Metrics:** View total food claimed, meals provided, and nearby donation counts at a glance.

### 3. Volunteer Dashboard (`/volunteer`)
A dispatch and delivery interface for volunteers:
- **Impact Profile:** Volunteers can track their community impact, viewing their total "Completed" deliveries and "Appreciation Credits Earned".
- **Live Delivery Feed:** When a Receiver requests a delivery, it dynamically appears in the Volunteer's pending task queue.
- **Delivery Management:** Volunteers can "Accept" and "Complete" deliveries. Completing tasks automatically updates their Impact Profile with credits.

### 4. Global State Persistence
- Built entirely on the frontend, the app utilizes React Context (`GlobalContext.jsx`) as a mock database. 
- Data flows seamlessly from Donor -> Receiver -> Volunteer, creating an interactive and responsive end-to-end prototype without needing a backend server refresh.

## 🛠 Tech Stack

- **Framework:** React.js + Vite
- **Styling:** Tailwind CSS for a highly polished, responsive, and modern aesthetic.
- **Icons:** `lucide-react` for scalable and crisp vector graphics.
- **Routing:** React Router v6 for clean, client-side navigation.
- **State Management:** React Context API for global, cross-dashboard data synchronization.

## 🏃‍♂️ Getting Started

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Run the Development Server:**
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to the local server URL provided in the terminal (usually `http://localhost:5173`).

## 🧪 How to Test the Flow

1. Go to the **Donate** tab. Fill in your organization, grant location access, add a few food items (with photos and expiry limits), and submit the form.
2. Go to the **Requests** tab. You will see the donation you just submitted. Click **"Claim & Request Delivery"**.
3. Go to the **Deliveries** tab. You will see the requested delivery appear. Click **"Accept Delivery"** and then **"Complete"** to watch your Volunteer Impact stats update in real-time.
