# 🎪 EventHub — Student Event Management & Tracking System

EventHub is a centralized web platform engineered to simplify campus event coordination. The system bridges the gap between organizers and students by automating the entire lifecycle of an event—from registration and seamless attendance check-ins to tracking competitive wins and distributing digital certificates.

---

## 🚀 Key Features

- **User & Event Registration:** Students can browse upcoming campus workshops, hackathons, or cultural events and register instantly with their academic profiles.
- **Attendance Tracking Matrix:** Simplifies check-ins for organizers, providing a clear dashboard to mark, audit, and track active student attendance.
- **Leaderboards & Win Logs:** Keeps a permanent ledger of competitive student achievements, podium finishes, and special recognition categories.
- **Automated Certificate Distribution:** Dynamically links attendance metrics and victory registries to auto-generate downloadable participation and merit certificates.

---

## 🛠️ Architecture & Tech Stack

- **Frontend:** HTML5, CSS3 Custom Variables (Clean modern dark-mode dashboard ecosystem), Vanilla JavaScript (ES6+ functional states).
- **Data Persistence:** Sandbox browser tracking database (`localStorage`) to handle user profiles, attendance sheets, and event logs smoothly without complex configuration overhead.

---

## 📂 Repository Layout

```text
├── index.html              # Landing portal & student/organizer login page
├── dashboard.html          # Student profile view showing registered events and wins
├── admin.html              # Organizer panel for checking attendance & logging victors
├── css/
│   └── style.css           # Global design tokens, responsive grid rules, and themes
└── js/
    ├── app.js              # Primary interactive data coordinator
    ├── storage.js          # Local browser database management layer
    └── certificate.js      # Dynamic digital canvas certificate generation engine
