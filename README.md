# ChitChat — Real-Time Messaging
A WhatsApp-inspired learning project for exchanging messages in invite-only chat rooms across devices.

[Try the live app](https://chitchat-falguni.carvedcrest64.chatgpt.site)

## Features
- Mobile-friendly chat layout, display names and chat room invitations.
- Persistent messages and automatic updates every 1.8 seconds using HTTP polling.
- SQLite-compatible storage, parameterized queries and input validation.
- Room isolation using random 128-bit invite codes.

## How it works
```mermaid
flowchart LR
  A[Browser A] -->|POST message| S[JavaScript HTTP API]
  S --> D[(SQLite / D1)]
  B[Browser B] -->|Poll new messages| S
  S -->|JSON response| B
```
1. Create a room and share its invite link.
2. The recipient joins using the secret room code.
3. POST requests validate and save messages; GET requests return new messages.
4. The frontend displays updates automatically.

## Run locally
Requires Node.js 22.13 or newer (Node 24 recommended). No npm dependencies.
```bash
node --version
npm test
npm start
```
Visit http://localhost:3000. Open a separate private/incognito browser window to simulate a second participant. Press Ctrl+C to stop. The local database file is excluded from Git.

## Files
- `worker/index.js`: interface and HTTP API used by the hosted app.
- `drizzle/0000_chat.sql`: database schema.
- `server.mjs`: local Node.js/SQLite adapter.
- `tests/chat.test.mjs`: tests two-way messaging, room isolation and validation.

## Deployment and privacy
The hosted app runs the same worker with a cloud D1 database bound as DB. GitHub Pages alone cannot run the backend; the live link above uses separate hosting. This is a prototype, not an end-to-end encrypted messaging service. Display names are not verified; anyone with an invite code can read and send messages. Do not share confidential information. No chat data or credentials are included in this repository.
