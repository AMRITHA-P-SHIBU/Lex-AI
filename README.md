# LexAI

## Admin setup

Copy `server/.env.example` to `server/.env`, set a long random `JWT_SECRET`, and configure `ADMIN_EMAIL` and `ADMIN_PASSWORD`. The sole administrator is provisioned from those environment values; admin registration is disabled. `CLIENT_URL` controls the allowed browser origin. Set `client/.env` from `client/.env.example` if the API URL differs from `http://localhost:5000/api`.

Run `npm install` in the repository root, `server`, and `client`, then run `npm run dev` from the root (or run each folder's `npm run dev` separately). Register a lawyer, open `/admin/login`, sign in with the configured admin credentials, approve the lawyer in the Pending tab, then sign in using that lawyer's account.
