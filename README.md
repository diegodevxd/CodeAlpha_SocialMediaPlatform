# CodeAlpha_SocialMediaPlatform

Mini social media app built for the CodeAlpha Full Stack Development internship (Task 2).
MERN stack: React (Vite) frontend, Express.js + MongoDB (Mongoose) backend.

## Features

- User registration/login with JWT auth (name, username, email, password, bio)
- Feed: shows posts from people you follow (+ your own); public feed when logged out
- Create posts, like/unlike posts, comment on posts
- User profiles with follow/unfollow and follower/following counts
- User search by name or username

## Stack

- **Frontend**: React 19, Vite, React Router, Axios
- **Backend**: Node.js, Express 5, Mongoose, JWT, bcryptjs
- **Database**: MongoDB (Atlas or local)

## Project structure

```
CodeAlpha_SocialMediaPlatform/
├── client/   React frontend
└── server/   Express API
```

## Local setup

### 1. Backend

```bash
cd server
npm install
cp .env.example .env   # fill in MONGODB_URI and JWT_SECRET
npm run seed             # optional: seeds 3 sample users + posts
npm run dev
```

Server runs on `http://localhost:5001`.

### 2. Frontend

```bash
cd client
npm install
cp .env.example .env    # points to the local API by default
npm run dev
```

Client runs on `http://localhost:5174` (or the next free Vite port).

### Seeded accounts (after `npm run seed`)

- `ada@codealpha.dev` / `password123` (follows alan and grace)
- `alan@codealpha.dev` / `password123`
- `grace@codealpha.dev` / `password123`

## API overview

| Method | Route                          | Description                        | Auth        |
| ------ | ------------------------------- | ----------------------------------- | ----------- |
| POST   | `/api/auth/register`            | Create an account                    | -           |
| POST   | `/api/auth/login`               | Log in                               | -           |
| GET    | `/api/auth/me`                  | Current user                         | User        |
| GET    | `/api/users/search?q=`          | Search users                         | -           |
| GET    | `/api/users/:username`          | Public profile + posts               | Optional    |
| POST   | `/api/users/:id/follow`         | Toggle follow/unfollow               | User        |
| GET    | `/api/posts`                    | Feed (following + own, or public)    | Optional    |
| POST   | `/api/posts`                    | Create a post                        | User        |
| GET    | `/api/posts/:id`                | Post detail                          | Optional    |
| DELETE | `/api/posts/:id`                | Delete own post                      | User        |
| POST   | `/api/posts/:id/like`           | Toggle like                          | User        |
| GET    | `/api/posts/:postId/comments`   | List comments                        | -           |
| POST   | `/api/posts/:postId/comments`   | Add comment                          | User        |
| DELETE | `/api/comments/:id`             | Delete own comment                   | User        |

## Deployment

- Frontend → Vercel
- Backend → Render
- Database → MongoDB Atlas
