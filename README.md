# 💬 Real-Time Chat Platform (Intern Project Module)

## 📌 Overview
This project is a **real-time communication platform** built as part of my internship at **NIT Silchar (S.N. Bose Summer Internship Program)**.  
The goal was to **centralize communication** for students, faculty, and staff by providing **one-on-one** and **group/channel messaging**.  

This module demonstrates my contribution to the project, specifically the **chat functionality** with **real-time messaging using WebSockets**.

---

## 🚀 Features
- 🔑 **Authentication**: JWT-based secure login for users.  
- 💬 **Messaging**: One-to-one and group (channel) chat.  
- ⚡ **Real-Time Updates**: WebSocket-based communication with **Socket.IO**.  
- 🏠 **Rooms/Channels**: Users join channels via **Socket.IO rooms**, messages are broadcast only to participants.  
- 🗂️ **Message Persistence**: Messages stored in **MongoDB** with sender, receiver/channel, type, and timestamps.  
- 🔁 **Auto Reconnect**: Handles user reconnection without message loss.  
- ✅ **Message Ordering**: Messages fetched in **timestamp order** to maintain conversation flow.  

---

## 🛠️ Tech Stack
- **Frontend**: React.js  
- **Backend**: Node.js, Express.js, Socket.IO  
- **Database**: MongoDB (Mongoose)  
- **Auth**: JWT Tokens (access + refresh flow)  

---

## 📂 Database Schema (Message Example)
```js
{
  senderId: String,
  recipientId: String,   // or channelId for group chats
  type: String,          // "text", "file", "audio", etc.
  content: String,
  timestamp: Date
}
```

---

## 🔄 Flow
1. **User login** → JWT issued after authentication.  
2. **Socket connection** established → User joins room(s).  
3. **Message sent** → Server validates and broadcasts via Socket.IO.  
4. **Message stored** → MongoDB persists with metadata.  
5. **On reconnect** → Messages re-fetched from DB based on `userId` and timestamps.  

---

## ⚡ Challenges & Fixes
- 🌀 **Duplicate messages** → Fixed by ensuring only **server broadcasts** messages, removing frontend-side local duplication.  
- 🔑 **JWT Expiry** → Resolved by reissuing tokens and reconnecting sockets automatically.  
- 📶 **Reconnection Issues** → Added logic to fetch missed messages on reconnect, maintaining continuity.  

---

## 📸 Demo (Optional)
*(You can add screenshots of chat UI if you have any)*  

---

## 🧑‍💻 Contribution
I was responsible for **designing and implementing the chat system**, including:  
- Backend: Socket.IO integration, JWT auth for WebSockets, message model.  
- Frontend: React chat components, socket events (`emit`, `on`, `rooms`).  
- Database: Mongoose schema design for messages, chat history queries.  

---

## 🔮 Future Improvements
- 🔐 End-to-end encryption for messages.  
- 📹 Video/voice call support.  
- 📨 Message delivery status (sent, delivered, seen).  
