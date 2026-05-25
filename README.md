# Real-Time Chat Application

A premium, simple, and real-time chat application built using **Node.js**, **Express**, and **Socket.io**. This application allows multiple users to connect, send, and receive messages in real time.

## 🚀 Features
* **Real-time communication:** Immediate messaging across all connected clients powered by Socket.io.
* **Static serving:** Minimal and clean express static serving architecture.
* **Modern Developer Experience:** Pre-configured scripts for local development with `nodemon` auto-reloading.

## 🛠️ Tech Stack
* **Backend:** Node.js, Express
* **Real-Time Engine:** Socket.io
* **Frontend:** Vanilla HTML, CSS, JavaScript

---

## 💻 Getting Started

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed (v16+ recommended).

### 2. Installation
Clone the repository and install dependencies:
```bash
npm install
```

### 3. Running the Server

#### For Development (with auto-reload/nodemon):
```bash
npm run dev
```

#### For Production:
```bash
npm start
```

Once started, open your browser and navigate to `http://localhost:9000`.

---

## 📂 Project Structure
```text
chat-app/
├── public/
│   └── index.html      # Client-side interface & Socket.io handlers
├── index.js            # Node.js server setup & Socket.io event listeners
├── package.json        # Project metadata and dependencies
└── README.md           # Documentation
```
