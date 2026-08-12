# 💬 LAN Chat

A real-time LAN chat application built with **Node.js, Express.js, and Socket.IO**.  
The application allows users connected to the same local network to communicate through a general chat or dedicated team/group chat rooms.

## 📌 Overview

LAN Chat is a real-time messaging application designed for communication between users on the same local network.

Users can create a username, communicate through a general chat, create teams, select available users to join a team, and exchange messages within team-specific chat rooms.

This project was created to practice real-time communication, client-server architecture, Socket.IO rooms, JavaScript, and web application development.

## ✨ Features

- 👤 Username creation
- 💬 Real-time general chat
- 👥 Create team/group chats
- 🧑‍🤝‍🧑 Select available online users when creating a team
- 🔒 Team-based messaging using Socket.IO rooms
- 🟢 Online user detection
- 🌓 Dark and light mode
- 💾 Preserve messages when switching between General Chat and Team Chat
- 🌐 LAN access through port 3000
- 📱 Simple responsive chat interface

## 🛠️ Technologies

| Technology | Purpose |
|------------|---------|
| HTML5 | Application structure |
| CSS3 | Styling and responsive layout |
| JavaScript | Client-side functionality |
| Node.js | Server-side runtime |
| Express.js | Web server |
| Socket.IO | Real-time communication |
| Git | Version control |
| GitHub | Source code hosting |

## 📂 Project Structure

```text
LAN-Chat/
│
├── server.js
├── package.json
├── package-lock.json
│
└── public/
    ├── index.html
    ├── app.js
    └── style.css

-------------------------------
Installation Guide:
1. Clone the repository
bash
https://github.com/vidaljasper14/LAN-CHAT

2. Open the project directory
bash
cd LAN-Chat

3. Install dependencies
bash
npm install

4. Start the application
bash
npm run dev

The server will start on:

http://localhost:3000
🌐 Using LAN Chat on a Local Network

The server is configured to listen on:

0.0.0.0:3000

This allows other devices on the same local network to connect to the application.

Find the computer's local IP address and open:

http://YOUR-LOCAL-IP:3000

For example:

http://192.168.1.100:3000

Make sure the devices are connected to the same network and that port 3000 is allowed through the computer's firewall.

💬 How It Works

LAN Chat uses Socket.IO to provide real-time communication between connected clients and the Node.js server.

General Chat

Messages sent in General Chat are broadcast to connected users.

User
  │
  ▼
Socket.IO Server
  │
  ├── User 1
  ├── User 2
  └── User 3
Team Chat

When a team is created, members can join a dedicated Socket.IO room.

Messages sent to the team are only delivered to users who are members of that team.

Team
 │
 ├── Member 1
 ├── Member 2
 └── Member 3
👥 Team Messaging

The team functionality allows users to:

Set a username.
View available online users.
Create a team.
Select other users as team members.
Join the team chat.
Send messages to team members.

The server validates team membership before allowing users to send team messages.

🌓 Dark / Light Mode

The application includes a theme button that allows users to switch between:

☀️ Light Mode
🌙 Dark Mode

The theme changes the application's background and interface colors.

💾 Message History While Switching Chats

The application keeps messages in the browser while the page is open.

For example:

General Chat
├── John: Hello!
├── Jane: Hi!
└── Alex: How are you?

Project Team
├── John: Project meeting at 2 PM
└── Jane: Sounds good!

Switching between General Chat and a Team Chat does not remove the messages from the current browser session.

**Note: Messages are currently stored in browser memory and are not permanently saved to a database. Refreshing the page will clear the message history.**

🔮 Future Improvements

Possible future improvements include:

🔐 User authentication
💾 Database-based message storage
💬 Private one-to-one messaging
👑 Team owner and administrator controls
➕ Add and remove team members
🚪 Leave team functionality
🗑️ Delete team functionality
🕐 Message timestamps
🔔 Message notifications
📎 File sharing
☁️ Cloud deployment
🎓 Learning Objectives

This project helped me develop practical experience with:

Real-time client-server communication
Socket.IO
Socket.IO rooms
Node.js and Express.js
JavaScript DOM manipulation
HTML and CSS
LAN networking
Git and GitHub
Event-driven programming
Building a full-stack web application

👨‍💻 Author

Jasper Vidal

Fresh B.S Computer Science Graduate

LinkedIn: www.linkedin.com/in/jasper-vidal
GitHub: https://github.com/vidaljasper14

