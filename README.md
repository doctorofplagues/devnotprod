# Node.js + Docker + Prisma + PostgreSQL Base App

This is a **Node.js web application boilerplate** using:

- Node.js 20 (Alpine base image)
- Express.js + TypeScript
- PostgreSQL (via Docker Compose)
- Prisma ORM
- pnpm package manager
- Dockerized development workflow

It’s built to run cleanly on **Debian 13** with Docker installed.

---

## ⚡ Prerequisites (Debian 13 Setup)

Before running this project, configure Debian with the following:

### 1. Update system
`bash`
`sudo apt update && sudo apt upgrade -y`

### 2. Update system
`curl -fsSL https://get.docker.com | sh`
`sudo systemctl enable docker`
`sudo systemctl start docker`

### 3. Add your user to the docker group

`sudo usermod -aG docker $USER`
`newgrp docker`

### 4. Install Docker Compose plugin
`sudo apt install docker-compose-plugin -y`

### 5. Verify installs
`docker --version`
`docker compose version`

## Getting Started

### 1. Clone this repository
`git clone https://github.com/yourname/node-docker-app.git`
`cd node-docker app`

### 2. Configure environment variables
`cp .env.example .env`

### 3. Build and start containers
`docker compose up -d --build`

### 4. Run database migrations
`docker compose exec app pnpm prisma migrate dev --name init`

### 5. Test the app
Open http://<server-ip>:3000

**🚀 Hello from Node.js + Docker + Debian 13!**

### 📂 Project Structure

node-docker-app/

├── src/

│   ├── index.ts              # Entry point

│   ├── routes/user.ts        # Example routes

│   ├── controllers/          # API controllers

│   └── services/             # Business logic

├── prisma/

│   └── schema.prisma         # Prisma schema

├── .dockerignore

├── .npmrc

├── Dockerfile

├── docker-compose.yml

├── package.json

├── tsconfig.json

├── .env.example

├── .gitignore

└── README.md

### Common Commands
`docker compose build --no-cache`
`docker compose restart app`
`docker compose logs -f app`
`docker compose exec app pnpm prisma studio`

### 🛡️ Notes

- .env should never be committed to Git — only .env.example.
- Prisma generates its client automatically during Docker build.
- PostgreSQL data persists in the named Docker volume postgres_data.
- To reset DB, remove the volume:
    `docker compose down -v`