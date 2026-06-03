# 🚀 MediaVault

MediaVault is a modern media discovery application built with **React.js** and **Redux Toolkit** that allows users to search and explore relevant images and videos based on their search queries.

This project was developed while learning **Redux Toolkit** and advanced state management concepts. Along with the core functionality, several custom enhancements were implemented to improve user experience and application performance.

---

## 📌 Features

### 🔍 Smart Media Search

- Search for media using keywords
- Fetches and displays relevant images and videos
- Real-time search experience

### 🖼️ Image Gallery

- Dedicated Images page
- Clean card-based layout
- Responsive design

### 🎥 Video Gallery

- Dedicated Videos page
- Organized video results
- Smooth user experience

### 📚 Saved Collections

- Save favorite media items
- Access saved content anytime
- Centralized collection management using Redux Toolkit

### 📄 Smart Pagination

- Pagination only appears when:
  - Results are available
  - Loading is completed

- Hidden during loading states
- Better user experience and cleaner UI

### 🔔 Toast Notifications

Implemented using React Toastify for:

- User feedback
- Success messages
- Error handling
- Action confirmations

### 🛣️ Routing System

Separate routes created for:

- Home
- Images
- Videos
- Saved Collections

---

## 🛠️ Tech Stack

### Frontend

- React.js
- JavaScript (ES6+)

### State Management

- Redux Toolkit
- React Redux

### Routing

- React Router DOM

### Notifications

- React Toastify

### Styling

- CSS3 + Tailwindcss

---

## 📂 Project Structure

```bash
src/
│
├── components/
│   ├── Navbar
│   ├── CollectionCard
│   └── Other Reusable Components
│
├── pages/
│   ├── Home
│   ├── Images
│   ├── Videos
│   ├── SavedCollections
│   └── Pagination
│
├── redux/
│   ├── store
│   ├── slices
│   └── reducers
│
├── services/
│   └── API Calls
│
└── App.jsx
```

---

## 🧠 Concepts Learned

This project helped strengthen my understanding of:

- Redux Toolkit
- Global State Management
- Async Data Fetching
- React Router
- Conditional Rendering
- Component Reusability
- Pagination Logic
- User Experience Optimization
- Toast Notifications
- Project Structure and Scalability

---

## ⚡ Installation

Clone the repository:

```bash
git clone https://github.com/your-username/media-vault.git
```

Move into the project directory:

```bash
cd media-vault
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

---

## 🎯 Future Improvements

- Authentication System
- User Profiles
- Infinite Scrolling
- Search History
- Dark/Light Theme Toggle
- Advanced Filtering
- Media Download Feature
- Favorites Synchronization

---

## 🙏 Acknowledgements

Special thanks to **Sarthak Sharma** and **Sheryians Coding School** for providing guidance and helping build a strong foundation in Redux Toolkit and React development.

---

## 👨‍💻 Author

**Divyanshu Chauhan**

Frontend Developer | React.js Enthusiast

Currently focused on building scalable React applications, mastering Redux Toolkit, and creating real-world projects that enhance problem-solving and development skills.

---

⭐ If you found this project helpful, consider giving it a star.
