# Mini Social Media Platform

A simple social media web application built using **HTML, CSS, JavaScript, Node.js, Express.js, and MongoDB**. Users can register, log in, create posts, like and comment on posts, follow other users, and view profiles.

## Features

- User Registration & Login
- User Profile
- Create and View Posts
- Like Posts
- Comment on Posts
- Follow Users

## Tech Stack

- HTML
- CSS
- JavaScript
- Node.js
- Express.js
- MongoDB

## Project Structure

```
SOCIAL-MEDIA-PLATFORM/
│
├── Client/
│   ├── css/
│   ├── js/
│   ├── images/
│   ├── index.html
│   ├── login.html
│   ├── register.html
│   └── profile.html
│
├── server/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── .gitignore
└── README.md
```

## Installation

1. Install dependencies:

```bash
cd server
npm install
```

2. Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

3. Start the server:

```bash
npm run dev
```

4. Open `Client/login.html` using **Live Server** or any web browser.

## License

This project is for learning and educational purposes.
