# StudentHub Deployment - Quick Start

Your StudentHub Laravel backend is ready to deploy to Render with PostgreSQL. This directory now contains everything you need.

## 📋 Start Here

1. **Read first**: `DEPLOYMENT_SUMMARY.md` - Overview of what was done
2. **Follow then**: `RENDER_DEPLOYMENT.md` - Step-by-step deployment guide
3. **Reference**: `DEPLOYMENT_CHECKLIST.md` - Track your progress
4. **Later**: `MOBILE_APP_UPDATE.md` - Update your mobile app after deployment

## 📁 New Files

### In `backend/` directory:
- **Dockerfile** - Docker container configuration for Render
- **.dockerignore** - Files excluded from Docker build
- **start.sh** - Startup script that runs migrations
- **RENDER_SETUP_NOTES.md** - Quick reference for setup

### In root directory:
- **RENDER_DEPLOYMENT.md** - Complete deployment guide (read this!)
- **MOBILE_APP_UPDATE.md** - Guide to update your React Native app
- **DEPLOYMENT_SUMMARY.md** - What was configured and why
- **DEPLOYMENT_CHECKLIST.md** - Checklist to track progress
- **README_DEPLOYMENT.md** - This file

### Updated files:
- **backend/.env.example** - Now shows PostgreSQL configuration
- **backend/routes/web.php** - Added `/health` endpoint for monitoring

## 🚀 Quick Start (5 Minutes)

### 1. Generate APP_KEY locally (do this now!)

```bash
cd backend
php artisan key:generate --show
```

Save the output (looks like `base64:xxxxxxxxxxxxxxxxxxxxxxxx=`)

### 2. Create Render PostgreSQL database

Visit https://render.com
- Click **+ New** → **PostgreSQL**
- Fill in details and create
- Note down: hostname, database name, username, password, port

### 3. Create Render Web Service

- Click **+ New** → **Web Service**
- Connect your GitHub repo
- Choose **Docker** environment
- Same region as PostgreSQL
- Click **Create**

### 4. Add Environment Variables

Add these to Render's environment variables:

```
APP_NAME=StudentHub
APP_ENV=production
APP_DEBUG=false
APP_KEY=<base64 key from step 1>
APP_URL=https://your-service.onrender.com
DB_CONNECTION=pgsql
DB_HOST=<from PostgreSQL dashboard>
DB_PORT=5432
DB_DATABASE=<from PostgreSQL dashboard>
DB_USERNAME=<from PostgreSQL dashboard>
DB_PASSWORD=<from PostgreSQL dashboard>
LOG_CHANNEL=single
QUEUE_CONNECTION=database
SESSION_DRIVER=database
CACHE_STORE=database
```

### 5. Deploy

Click **Deploy** in Render and wait for completion.

### 6. Run migrations

Go to your Render web service → **Shell** → Run:

```bash
php artisan migrate --force
```

### 7. Test

```bash
curl https://your-service.onrender.com/health
```

Should return: `{"status":"healthy","timestamp":"..."}`

### 8. Update mobile app

Replace API URL in your React Native app:

```javascript
// OLD
const API_URL = 'http://192.168.x.x:8000/api';

// NEW
const API_URL = 'https://your-service.onrender.com/api';
```

Rebuild your APK and install.

## ✅ What's Ready

- ✅ Docker configuration for Render
- ✅ PostgreSQL support (all migrations compatible)
- ✅ All existing API endpoints preserved
- ✅ Authentication system intact
- ✅ Health check endpoint added
- ✅ Production optimizations configured
- ✅ Environment variables documented

## 🔍 Important Notes

- **Region**: PostgreSQL and Web Service must be in **same region**
- **Internal URL**: Use the **internal** database URL (ends with `.internal`)
- **No hardcoded credentials**: All secrets go in Render environment variables
- **No code changes needed**: All existing functionality works as-is
- **Local development unaffected**: You can still use SQLite locally

## 📚 Documentation

| Document | Purpose |
|----------|---------|
| `DEPLOYMENT_SUMMARY.md` | What was done and why |
| `RENDER_DEPLOYMENT.md` | Complete step-by-step guide (read this!) |
| `DEPLOYMENT_CHECKLIST.md` | Track progress, check off items |
| `MOBILE_APP_UPDATE.md` | Update your mobile app |
| `RENDER_SETUP_NOTES.md` | Quick reference in backend/ |
| `README_DEPLOYMENT.md` | This file |

## 🆘 Troubleshooting

**Docker build fails?**
- Check Render build logs
- Verify `.env` variables are correct
- Ensure Dockerfile is in backend directory

**Can't connect to database?**
- Verify PostgreSQL and Web Service are in same region
- Use internal database URL (not external)
- Double-check DB_HOST, DB_USERNAME, DB_PASSWORD

**Migrations didn't run?**
- Run manually in Render Shell: `php artisan migrate --force`
- Verify database connection first with `php artisan db:monitor`

**Mobile app won't connect?**
- Use `https://` not `http://`
- Check exact service URL from Render dashboard
- Verify Bearer token is being sent
- Test health endpoint first

## 📖 Full Guide

For detailed instructions, open:

```
👉 RENDER_DEPLOYMENT.md 👈
```

This is the main guide with screenshots and detailed explanations.

## 🎯 Next Steps

1. ☐ Read `RENDER_DEPLOYMENT.md` (20 mins)
2. ☐ Create PostgreSQL database (5 mins)
3. ☐ Create Web Service (2 mins)
4. ☐ Set environment variables (5 mins)
5. ☐ Deploy (10 mins)
6. ☐ Run migrations (1 min)
7. ☐ Test API (5 mins)
8. ☐ Update mobile app (10 mins)
9. ☐ Build and test APK (20 mins)

**Total time: ~1 hour to full deployment**

## ✨ Features Working After Deployment

- ✅ User registration
- ✅ User login with Bearer token
- ✅ User profile management
- ✅ Task CRUD operations
- ✅ Note CRUD operations
- ✅ Study plan management
- ✅ Grade tracking
- ✅ Study session logging
- ✅ Dashboard data
- ✅ Study statistics
- ✅ All API endpoints
- ✅ Sanctum authentication

## 🔐 Security Features

- ✅ No hardcoded credentials
- ✅ HTTPS required for Render
- ✅ Bearer token authentication
- ✅ Database password protected
- ✅ APP_KEY secured
- ✅ Environment variables in Render

## 📱 After Deployment

Your Android APK will now communicate with:

```
https://your-service.onrender.com/api
```

Instead of:

```
http://your-local-ip:8000/api
```

This means you can:
- Use the app anywhere with internet
- Not depend on your laptop being on
- Share the app with others
- Access from multiple devices

## 🎉 You're Ready!

Everything is configured. Follow the RENDER_DEPLOYMENT.md guide step-by-step and your StudentHub API will be live in about an hour.

Good luck! 🚀
