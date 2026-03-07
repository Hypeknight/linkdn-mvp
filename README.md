# linkdn-mvp
First version of the Linkd' N Entertainment System
# Linkd'N MVP

A basic MVP for testing the Linkd'N concept:
- venue clients join a shared room
- each venue can publish camera + microphone
- venues can view the remote stream
- a moderator can join and monitor the room

## Stack
- Node.js
- Express
- LiveKit
- HTML / JavaScript

## Project Structure

linkdn-mvp/
├── README.md
├── .gitignore
├── server/
│   ├── package.json
│   ├── .env.example
│   └── index.js
└── web/
    ├── index.html
    └── moderator.html

## Setup

### 1. Install dependencies
cd server
npm install

### 2. Create env file
Copy `.env.example` to `.env` and fill in your LiveKit values.

### 3. Start token server
npm start

The token server runs on:
http://localhost:5050

### 4. Start frontend
In another terminal:

cd web
python3 -m http.server 8080

Open:
http://localhost:8080

Moderator page:
http://localhost:8080/moderator.html

## MVP Test
Open the venue page on two devices:
- Device 1 identity: KC-venue
- Device 2 identity: Miami-venue
- Room: kc-vs-miami

Join from both and toggle camera/mic.

You should see both venues connected.

## Notes
This MVP is for proof of concept only.
Next versions can add:
- moderator mute/disconnect controls
- room scheduling
- overlays
- event timers
- role-based venue permissions
- DJ audio input routing