# Keshab Kadal — Personal Portfolio

A modern, responsive personal portfolio built with Node.js, Express, EJS, HTML, CSS, and JavaScript.

## Requirements
- Node.js LTS
- npm

## Installation
```bash
npm install
```

## Environment
Copy `.env.example` to `.env`. Set `PORT=3000` or use another available port.

## Run locally
```bash
npm start
```
For development with automatic restarts:
```bash
npm run dev
```

Open http://localhost:3000.

## Health check
Visit http://localhost:3000/health. A JSON response with `status: "ok"` confirms the server is running.

## Technologies
- Node.js and Express
- EJS templates
- HTML5, CSS3, JavaScript
- Helmet, dotenv, Nodemailer, express-rate-limit

## License
MIT
