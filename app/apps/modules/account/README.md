# Account Module

This Next.js application handles user authentication (login and registration) as part of the Rush88 Multi-Zone architecture.

The development server will start on port 3001 (or the next available port).

## Accessing the Application

⚠️ **Important:** Due to the `basePath: '/account'` configuration in `next.config.js`, all routes are prefixed with `/account`.

Access the application at:

- **Login page:** http://localhost:3001/account/login
- **Register page:** http://localhost:3001/account/register

Attempting to access `http://localhost:3001/login` or `http://localhost:3001/register` directly will result in a 404 error.

## Multi-Zone Configuration

This module uses Next.js Multi-Zones configuration:

- `basePath: '/account'` - All routes are prefixed with `/account`
- `assetPrefix: '/account-static'` - Static assets are prefixed with `/account-static`

This allows the main app to proxy requests appropriately and avoid route conflicts between different modules.
