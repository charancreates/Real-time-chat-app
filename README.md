# Real-time Chat App

A room-based chat app built with the MERN stack and Socket.IO. Users register, join a room and exchange messages live.

## Features

- Registration and login with bcrypt-hashed passwords and JWTs that last 7 days
- Socket connections authenticated with the same JWT
- Three chat rooms with live messaging
- The latest 20 messages load when you join a room
- Live list of who is online in each room
- Messages stored in MongoDB

## Tech stack

- **Frontend:** React 19, Vite, Tailwind CSS 4, React Router, Axios, Socket.IO client
- **Backend:** Node.js, Express 5, Socket.IO, Mongoose, JSON Web Tokens
- **Database:** MongoDB

## Getting started

You need Node.js and a MongoDB database.

### Backend

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Set `MONGO_URI` and `JWT_SECRET` in `.env`. Keep `PORT=3000`, because the frontend connects to `http://localhost:3000`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173/register` to create an account.

## REST API

| Method | Path | Description |
| --- | --- | --- |
| `POST` | `/auth/register` | Create an account and receive a token |
| `POST` | `/auth/login` | Log in and receive a token |

## Socket events

| Event | Direction | Purpose |
| --- | --- | --- |
| `join` | Client to server | Join a room |
| `message` | Both | Send or receive a message |
| `history` | Server to client | Latest 20 messages in the room |
| `onlineUsers` | Server to client | Users currently in the room |
