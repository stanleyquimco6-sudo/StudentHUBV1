# Render Setup - Quick Reference for StudentHub Backend

## Files Created for Deployment

This project now includes the following files for Render deployment:

1. **Dockerfile** - Container configuration for Render
2. **.dockerignore** - Excludes unnecessary files from Docker build
3. **start.sh** - Startup script that runs migrations and optimizations
4. **RENDER_DEPLOYMENT.md** - Complete deployment guide (read this first!)
5. **.env.example** - Updated with PostgreSQL configuration

## Quick Setup Steps

### 1. Generate APP_KEY Locally

```bash
cd backend
php artisan key:generate --show
```

This will output something like:
```
base64:xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx=
```

**Save this value** - you'll need it in Render's environment variables.

### 2. Create PostgreSQL Database on Render

1. Go to https://render.com
2. Click **+ New** → **PostgreSQL**
3. Fill in details and create
4. Note down:
   - Internal Database URL
   - Database name
   - Username
   - Password
   - Host
   - Port (usually 5432)

### 3. Create Web Service on Render

1. Click **+ New** → **Web Service**
2. Connect your GitHub repository
3. Select the backend folder (if monorepo)
4. Environment: **Docker**
5. Region: **Same as PostgreSQL**

### 4. Add Environment Variables

Add these to your Render web service:

```
APP_NAME=StudentHub
APP_ENV=production
APP_DEBUG=false
APP_KEY=base64:xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx=
APP_URL=https://your-service-name.onrender.com

DB_CONNECTION=pgsql
DB_HOST=dpg-xxxxx.internal
DB_PORT=5432
DB_DATABASE=studenthub
DB_USERNAME=studenthub_user
DB_PASSWORD=your_secure_password

LOG_CHANNEL=single
QUEUE_CONNECTION=database
SESSION_DRIVER=database
CACHE_STORE=database
```

Replace placeholders with your actual values from the PostgreSQL database creation.

### 5. Deploy

Click **Deploy** and wait for the deployment to complete. Watch the logs for any errors.

### 6. Run Migrations

After deployment succeeds:

1. Go to your web service in Render
2. Click **Shell**
3. Run:
   ```bash
   php artisan migrate --force
   ```

## Verification

Test your deployment:

```bash
# Health check
curl https://your-service-name.onrender.com/health

# Try registering a user
curl -X POST https://your-service-name.onrender.com/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123",
    "password_confirmation": "password123"
  }'
```

## PostgreSQL Configuration Notes

- **Internal URL** is for services within Render (use this!)
- **External URL** is for outside connections (don't use for backend)
- Database is in **private network** - only accessible from web services in same region
- **Same region required** - PostgreSQL and Web Service must be in same region

## Troubleshooting

### "Build failed"
- Check build logs in Render dashboard
- Ensure Dockerfile is in the backend directory
- Verify all required files are present

### "Database connection refused"
- Verify DB_HOST, DB_PORT, DB_DATABASE, DB_USERNAME, DB_PASSWORD
- Ensure PostgreSQL and Web Service are in same region
- Check that internal URL is used (ends with `.internal`)

### "Migrations failed"
- Ensure database connection is working first
- Check that migrations exist in `database/migrations/`
- Run migrations in Render Shell manually

### "Port error"
- Dockerfile already handles $PORT environment variable
- No need to modify port configuration

## Important Notes

⚠️ **Security:**
- Never commit `.env` with real credentials
- Use Render's environment variables only
- Keep `APP_KEY` and `DB_PASSWORD` secret
- Use `https://` for all API requests in production

⚠️ **Free Tier:**
- Services spin down after 15 minutes of inactivity
- First request after spin-down is slower
- Upgrade to Starter plan for consistent performance

⚠️ **Database:**
- Backups on free tier are limited
- Consider upgrading PostgreSQL plan for reliability
- Keep backup of important data

## Useful Commands in Render Shell

```bash
# Check database connection
php artisan db:monitor

# View logs
tail -f storage/logs/laravel.log

# Run artisan commands
php artisan tinker

# Clear caches
php artisan config:clear
php artisan cache:clear

# Check status
php artisan status
```

## Next Steps

1. Follow RENDER_DEPLOYMENT.md for detailed instructions
2. Update your mobile app API URL (see MOBILE_APP_UPDATE.md)
3. Test all API endpoints
4. Monitor logs and metrics in Render dashboard
5. Set up automated backups for PostgreSQL

## Support Resources

- [Render Docs](https://docs.render.com)
- [Laravel Docs](https://laravel.com/docs)
- [Laravel Deployment](https://laravel.com/docs/deployment)
- [Docker Docs](https://docs.docker.com)

## Checklist Before Going Live

- [ ] PostgreSQL database created on Render
- [ ] Web service created on Render
- [ ] All environment variables set correctly
- [ ] APP_KEY generated and added
- [ ] Migrations run successfully
- [ ] Health endpoint responds: `/health`
- [ ] Can register new user: `POST /api/auth/register`
- [ ] Can login: `POST /api/auth/login`
- [ ] Can access protected endpoints with token
- [ ] Mobile app updated with Render URL
- [ ] APK rebuilt and tested
- [ ] Logs monitoring set up

---

**You're almost there!** Follow the deployment guide step-by-step and your StudentHub API will be live on Render.
