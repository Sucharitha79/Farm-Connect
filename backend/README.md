# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## Backend environment

The API reads its configuration from `backend/.env`. Before starting it, replace
the `MONGODB_URI` placeholder with your MongoDB connection string. A local
`backend/.env` is ignored by Git; for a fresh checkout, copy
`backend/.env.example` to `backend/.env`. Keep real credentials out of the
example file and source control.

### Production deployment

Use `backend/.env.production.example` as the deployment checklist, but add its
values to your hosting provider's backend environment-variable settings rather
than committing a production `.env` file. Set `NODE_ENV=production`, use a
private MongoDB connection string, generate a unique random `JWT_SECRET`, and
set `CORS_ORIGIN` to your deployed frontend URL(s). Configure all three
Cloudinary values because production uploads require Cloudinary. Configure SMTP
if registration or password-reset email codes should be sent. `PORT` is
normally provided by the hosting platform.

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Backend email OTP configuration

Set `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=587`, `SMTP_SECURE=false`,
`SMTP_USER`, `SMTP_PASSWORD`, and `SMTP_FROM` in `backend/.env`. Create a Google
App Password after enabling 2-Step Verification; use that App Password for
`SMTP_PASSWORD`, not the Gmail account password. Keep `.env` private and never
commit SMTP credentials. See `backend/.env.example` for the variable names.

The API emails registration and password-reset verification codes. Codes are
stored as hashes, expire after five minutes, and may be resent after a
60-second cooldown. Login uses the verified account's saved role and requires
only the registered email address and password.

## Product image uploads

In development, uploaded listing images are stored under `backend/uploads` when
Cloudinary is not configured. To use Cloudinary, set
`CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET` in
`backend/.env`. Cloudinary credentials are required in production because local
disk storage is not suitable for ephemeral or multi-instance deployments.
