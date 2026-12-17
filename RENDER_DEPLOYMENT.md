# StudentHub Laravel Backend - Render Deployment Guide

This guide walks you through deploying your StudentHub Laravel backend to Render with a PostgreSQL database.

## Prerequisites

Before starting, ensure you have:
- A [Render.com](https://render.com) account
- Your StudentHub Laravel backend repository pushed to GitHub
- Access to your Render dashboard

## Step 1: Create a PostgreSQL Database on Render

1. Log in to your Render dashboard
2. Click **+ New** and select **PostgreSQL**
3. Configure the database:
   - **Name**: `studenthub-db` (or your preferred name)
   - **Database**: `studenthub` (this is the database name)
   - **User**: `studenthub_user` (this is the database username)
   - **Region**: Select the region closest to you
   - **PostgreSQL Version**: 15 or higher
   - **Free tier**: Yes (if using free tier)

4. After creation, Render will display your connection information:
   - **Internal Database URL** (use this for internal services)
   - **Database name** (e.g., `studenthub`)
   - **Username** (e.g., `studenthub_user`)
   - **Password** (save this securely!)
   - **Host** (e.g., `dpg-xxx.internal`)
   - **Port** (usually `5432`)

**Save these credentials in a secure location** — you'll need them in Step 3.

## Step 2: Create a Web Service on Render

1. Click **+ New** and select **Web Service**
2. Connect your GitHub repository containing the StudentHub backend
3. Configure the web service:
   - **Name**: `studenthub-api` (or your preferred name)
   - **Environment**: `Docker`
   - **Region**: Select the same region as your PostgreSQL database
   - **Branch**: `main` (or your default branch)
   - **Build Command**: Leave as is (Render will auto-detect the Dockerfile)
   - **Start Command**: Leave blank (Dockerfile has the entry point)

4. Click **Create Web Service** and proceed to Step 3

## Step 3: Set Environment Variables

Render will now prompt you to add environment variables. Add the following:

| Variable Name | Value | Notes |
|---|---|---|
| `APP_NAME` | `StudentHub` | Application name |
| `APP_ENV` | `production` | Production environment |
| `APP_DEBUG` | `false` | Disable debug mode in production |
| `APP_URL` | `https://your-service-name.onrender.com` | Replace with your actual Render URL |
| `DB_CONNECTION` | `pgsql` | PostgreSQL connection |
| `DB_HOST` | Your internal host from Step 1 | e.g., `dpg-xxx.internal` |
| `DB_PORT` | `5432` | PostgreSQL port |
| `DB_DATABASE` | Your database name from Step 1 | e.g., `studenthub` |
| `DB_USERNAME` | Your username from Step 1 | e.g., `studenthub_user` |
| `DB_PASSWORD` | Your password from Step 1 | **Keep this secret!** |
| `LOG_CHANNEL` | `single` | Logging channel |
| `QUEUE_CONNECTION` | `database` | Queue connection type |
| `SESSION_DRIVER` | `database` | Session storage |
| `CACHE_STORE` | `database` | Cache storage |

### Generating APP_KEY

You need to generate a unique `APP_KEY` for your application:

1. Run this command **locally** in your backend directory:
   ```bash
   php artisan key:generate --show
   ```

2. This will output something like: `base64:xxxxxxxxxxxxxxxxxxxxxxxxxxxx`

3. Add `APP_KEY` to your Render environment variables with this value

**Important:** Each application instance must have its own `APP_KEY`. Never share this value.

## Step 4: Deploy

After setting all environment variables:

1. Render will automatically start building your application from the Dockerfile
2. Watch the deployment logs to ensure there are no errors
3. Once deployment is complete, your API will be live at `https://your-service-name.onrender.com`

## Step 5: Run Database Migrations

After the initial deployment, run migrations to create your database tables:

1. In your Render dashboard, go to your web service
2. Click the **Shell** tab
3. Run the following command:
   ```bash
   php artisan migrate --force
   ```

This will create all necessary tables in your PostgreSQL database.

## Step 6: Update Your React Native Mobile App

Now update your Axios client configuration in your React Native Expo app:

```javascript
// Replace your local IP with the Render URL
const API_URL = 'https://your-service-name.onrender.com/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});
```

Then update your authentication flow to use this API:

```javascript
// Login example
const response = await api.post('/auth/login', {
  email: 'user@example.com',
  password: 'password123',
});

// Store the token in Expo SecureStore
await SecureStore.setItemAsync('auth_token', response.data.data.access_token);

// Use token in subsequent requests
api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
```

## Verification

### Test the API Health Endpoint

```bash
curl https://your-service-name.onrender.com/health
```

Expected response:
```json
{
  "status": "healthy",
  "timestamp": "2024-01-15T10:30:00+00:00"
}
```

### Test Authentication

```bash
# Register
curl -X POST https://your-service-name.onrender.com/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123",
    "password_confirmation": "password123"
  }'

# Login
curl -X POST https://your-service-name.onrender.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

## API Endpoints

All protected endpoints require the `Authorization: Bearer <token>` header:

**Public endpoints:**
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

**Protected endpoints (require auth token):**
- `GET /api/auth/me` - Get authenticated user
- `POST /api/auth/logout` - Logout user
- `POST /api/auth/update` - Update user profile
- `GET /api/tasks` - List user tasks
- `POST /api/tasks` - Create task
- `GET /api/tasks/{id}` - Get task
- `PUT /api/tasks/{id}` - Update task
- `DELETE /api/tasks/{id}` - Delete task
- `GET /api/notes` - List user notes
- `POST /api/notes` - Create note
- `GET /api/study-plans` - List study plans
- `POST /api/study-plans` - Create study plan
- `GET /api/grades` - List grades
- `POST /api/grades` - Create grade
- `GET /api/study-sessions` - List study sessions
- `POST /api/study-sessions` - Create study session
- `GET /api/study-stats` - Get study statistics
- `GET /api/dashboard` - Get dashboard data

## Troubleshooting

### Deployment fails with "Build error"
- Check the build logs in Render
- Ensure all PHP extensions are installed (the Dockerfile includes PostgreSQL support)
- Verify your `.env` variables are set

### Database connection errors
- Verify `DB_HOST`, `DB_PORT`, `DB_USERNAME`, `DB_PASSWORD`, and `DB_DATABASE` are correct
- Ensure the PostgreSQL database is in the same region as your web service
- Check that the internal database URL is used (not the external one)

### CORS errors from mobile app
- Add CORS middleware if needed (configure in `config/cors.php`)
- Ensure `APP_URL` matches your Render service URL

### Free tier limitations
- Render free tier services spin down after 15 minutes of inactivity
- Your first request after spin-down may take longer to respond
- Consider upgrading to Starter plan for production use

## Monitoring

Monitor your application in Render:
- **Logs**: View application logs in the Render dashboard
- **Metrics**: Check CPU, memory, and network usage
- **Health**: Render automatically checks the `/health` endpoint

## Next Steps

1. Build and test your Android APK with the new API URL
2. Monitor your application logs for any issues
3. Consider setting up automated backups for your PostgreSQL database
4. Plan for scaling if your user base grows

For more information, visit:
- [Render Documentation](https://docs.render.com)
- [Laravel Documentation](https://laravel.com/docs)
- [Laravel Sanctum](https://laravel.com/docs/sanctum)
