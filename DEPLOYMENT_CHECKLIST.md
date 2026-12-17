# StudentHub Render Deployment Checklist

Print this checklist and check off each item as you complete them.

## Pre-Deployment (Local)

### Generate Application Key
```
cd backend
php artisan key:generate --show
```
- [ ] Command executed successfully
- [ ] Output copied and saved (looks like `base64:xxxxxxxxxxxxxxxxxxxxxxxx=`)
- [ ] Stored in secure location

### Verify Local Setup
- [ ] `.env.example` updated with PostgreSQL settings
- [ ] `Dockerfile` present in backend directory
- [ ] `.dockerignore` present in backend directory
- [ ] `start.sh` present in backend directory
- [ ] Health endpoint added to `routes/web.php`
- [ ] All migrations present in `database/migrations/`

### Database Verification
- [ ] All migrations verified as PostgreSQL-compatible
- [ ] No MySQL-specific syntax found
- [ ] Foreign key constraints will work correctly
- [ ] Enum fields properly configured

### API Verification
- [ ] All auth endpoints preserved
- [ ] All CRUD endpoints preserved
- [ ] All protected routes use `auth:sanctum` middleware
- [ ] Controllers unchanged
- [ ] Models unchanged

## Render Setup (In Order)

### Create PostgreSQL Database

**In Render Dashboard:**
1. [ ] Logged into https://render.com
2. [ ] Clicked **+ New** → **PostgreSQL**
3. [ ] Filled in database configuration:
   - [ ] Name: `studenthub-db` (or preferred name)
   - [ ] Region: Selected (note the region!)
   - [ ] PostgreSQL version: 15 or higher
   - [ ] Free tier selected (if applicable)
4. [ ] Database created successfully

**Save This Information:**
- [ ] Database name: `________________`
- [ ] Username: `________________`
- [ ] Password: `________________` (keep secure!)
- [ ] Internal host: `________________`
- [ ] Port: `5432` or `________________`
- [ ] Region: `________________`

### Create Web Service

**In Render Dashboard:**
1. [ ] Clicked **+ New** → **Web Service**
2. [ ] Connected GitHub repository with StudentHub
3. [ ] Configuration set:
   - [ ] Name: `studenthub-api` (or preferred name)
   - [ ] Environment: **Docker** selected
   - [ ] Region: **Same as PostgreSQL** (important!)
   - [ ] Branch: `main` or default branch
4. [ ] Web service created (paused on environment variables step)

### Configure Environment Variables

**In Render Web Service Dashboard:**

Application Settings:
- [ ] `APP_NAME` = `StudentHub`
- [ ] `APP_ENV` = `production`
- [ ] `APP_DEBUG` = `false`
- [ ] `APP_KEY` = `base64:xxxxxxxxxxxxxxxxxxxxxxxx=` (from earlier)
- [ ] `APP_URL` = `https://your-service-name.onrender.com`

Database Settings:
- [ ] `DB_CONNECTION` = `pgsql`
- [ ] `DB_HOST` = Internal host from PostgreSQL (from above)
- [ ] `DB_PORT` = `5432`
- [ ] `DB_DATABASE` = Database name from PostgreSQL (from above)
- [ ] `DB_USERNAME` = Username from PostgreSQL (from above)
- [ ] `DB_PASSWORD` = Password from PostgreSQL (from above)

Application Settings (Continued):
- [ ] `LOG_CHANNEL` = `single`
- [ ] `QUEUE_CONNECTION` = `database`
- [ ] `SESSION_DRIVER` = `database`
- [ ] `CACHE_STORE` = `database`

**Important Notes:**
- [ ] All environment variables double-checked for typos
- [ ] PostgreSQL and Web Service are in **same region**
- [ ] Using **internal** database URL (not external)
- [ ] `APP_KEY` is set correctly
- [ ] No secrets hardcoded in repository

### Deploy Application

1. [ ] Clicked **Deploy** in Render
2. [ ] Deployment started (watch the logs)
3. [ ] Build completed successfully:
   - [ ] Docker image built
   - [ ] Dependencies installed
   - [ ] No errors in build logs
4. [ ] Service started successfully:
   - [ ] Service status shows "Live"
   - [ ] No errors in runtime logs
5. [ ] Service received a URL: `https://______________________.onrender.com`
6. [ ] Save this URL for later

### Run Database Migrations

1. [ ] In Render Web Service, clicked **Shell**
2. [ ] In shell, ran: `php artisan migrate --force`
3. [ ] Command completed successfully:
   - [ ] All migrations ran
   - [ ] No errors reported
   - [ ] Tables created in PostgreSQL
4. [ ] Closed shell

## Post-Deployment Testing

### Test Health Endpoint

```bash
curl https://your-service-name.onrender.com/health
```
- [ ] Command executed
- [ ] Response received: `{"status":"healthy","timestamp":"..."`
- [ ] Status code: `200`

### Test User Registration

```bash
curl -X POST https://your-service-name.onrender.com/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123",
    "password_confirmation": "password123"
  }'
```
- [ ] Command executed
- [ ] Response received with access token
- [ ] Status code: `201`
- [ ] Token stored: `____________________`

### Test User Login

```bash
curl -X POST https://your-service-name.onrender.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```
- [ ] Command executed
- [ ] Response received with access token
- [ ] Status code: `200`
- [ ] Token matches registration token

### Test Protected Endpoint

```bash
curl -X GET https://your-service-name.onrender.com/api/auth/me \
  -H "Authorization: Bearer <token_from_above>"
```
- [ ] Command executed
- [ ] User data returned
- [ ] Status code: `200`
- [ ] Email matches: `test@example.com`

### Test API Functionality

Using Postman or cURL, test:
- [ ] GET `/api/tasks` - returns empty array or tasks
- [ ] POST `/api/tasks` - create new task (requires auth)
- [ ] GET `/api/notes` - returns notes
- [ ] POST `/api/study-plans` - create study plan
- [ ] GET `/api/dashboard` - returns dashboard data
- [ ] GET `/api/study-stats` - returns stats

## Mobile App Update

### Update API Configuration

1. [ ] Located API client configuration file in React Native app
2. [ ] Found the API base URL variable
3. [ ] Replaced local IP/localhost with Render URL:
   - [ ] Old: `http://192.168.x.x:8000/api` or similar
   - [ ] New: `https://your-service-name.onrender.com/api`

### Update Axios Configuration

- [ ] API client uses `https://` protocol
- [ ] Default headers configured correctly
- [ ] Request interceptor adds Bearer token
- [ ] Response interceptor handles 401 errors
- [ ] Token stored in Expo SecureStore

### Rebuild Mobile App

```bash
cd mobile
npx expo build:android --release
```
- [ ] Build command started
- [ ] Build completed successfully
- [ ] APK downloaded to local machine
- [ ] APK ready for installation

### Install on Android Device

- [ ] APK transferred to Android device
- [ ] APK installed successfully
- [ ] App opens without errors
- [ ] App connects to API (no connection errors)

## Mobile App Testing

### Test Registration in Mobile App

- [ ] Opened app
- [ ] Navigated to registration screen
- [ ] Filled in test user details
- [ ] Clicked register
- [ ] Success message displayed
- [ ] Token stored in SecureStore
- [ ] Navigated to home/dashboard
- [ ] Can see user profile

### Test Login in Mobile App

- [ ] Logged out (if already logged in)
- [ ] Opened login screen
- [ ] Entered credentials
- [ ] Clicked login
- [ ] Success message displayed
- [ ] Token stored in SecureStore
- [ ] Navigated to home/dashboard

### Test Protected Features

- [ ] Can create tasks
- [ ] Tasks saved to database
- [ ] Can create notes
- [ ] Can create study plans
- [ ] Can view grades
- [ ] Can start study sessions
- [ ] Dashboard loads correctly
- [ ] All data persists across app restarts

### Test Error Handling

- [ ] Try login with wrong password → Error message shown
- [ ] Try register with existing email → Error message shown
- [ ] Turn off internet → Appropriate error shown
- [ ] Turn internet back on → App recovers correctly
- [ ] Token expiration handled gracefully

## Production Verification

### Monitor Application

1. [ ] Opened Render Web Service dashboard
2. [ ] Checked service status: **Live**
3. [ ] Monitored logs: No errors visible
4. [ ] Checked metrics:
   - [ ] CPU usage reasonable
   - [ ] Memory usage reasonable
   - [ ] Network requests normal

### Database Verification

1. [ ] Opened Render PostgreSQL dashboard
2. [ ] Verified database is running
3. [ ] Checked connection stats
4. [ ] Verified tables exist:
   - [ ] `users`
   - [ ] `tasks`
   - [ ] `notes`
   - [ ] `study_plans`
   - [ ] `grades`
   - [ ] `study_sessions`
   - [ ] `personal_access_tokens`

### Security Verification

- [ ] ✅ No hardcoded credentials in code
- [ ] ✅ All secrets in Render environment variables
- [ ] ✅ Using `https://` protocol
- [ ] ✅ APP_DEBUG is `false`
- [ ] ✅ Bearer token authentication working
- [ ] ✅ Protected endpoints require auth

## Troubleshooting (If Needed)

### If Deployment Failed

- [ ] Checked build logs in Render
- [ ] Identified error message
- [ ] Fixed issue (see RENDER_SETUP_NOTES.md)
- [ ] Clicked **Redeploy** in Render
- [ ] Deployment succeeded on retry

### If Database Connection Failed

- [ ] Verified DB_HOST is internal URL (ends with `.internal`)
- [ ] Verified PostgreSQL and Web Service in same region
- [ ] Verified all DB environment variables are correct
- [ ] Ran: `php artisan db:monitor` in Render Shell
- [ ] Connection successful

### If Migrations Failed

- [ ] Verified database connection first
- [ ] Checked migrations exist in `database/migrations/`
- [ ] Ran migrations manually in Render Shell: `php artisan migrate --force`
- [ ] Verified all tables created in PostgreSQL dashboard

### If Mobile App Won't Connect

- [ ] Verified API URL is correct (no typos)
- [ ] Verified using `https://` not `http://`
- [ ] Verified Render service status is **Live**
- [ ] Tested health endpoint: `/health`
- [ ] Checked Authorization header format
- [ ] Verified Bearer token format

## Final Verification

Before calling deployment complete:

- [ ] API accessible from mobile app
- [ ] Can register new user from app
- [ ] Can login from app
- [ ] Can create tasks from app
- [ ] Tasks persist in PostgreSQL
- [ ] Can access all protected endpoints
- [ ] Error handling works correctly
- [ ] No hardcoded credentials anywhere
- [ ] All environment variables set correctly
- [ ] Render service is monitoring health endpoint
- [ ] PostgreSQL backups configured (optional but recommended)

## Go Live Confirmation

- [ ] ✅ All items checked off above
- [ ] ✅ Mobile app tested thoroughly
- [ ] ✅ API working correctly
- [ ] ✅ Database persisting data
- [ ] ✅ Ready for production use

**Deployment Date:** `________________`
**Service URL:** `https://______________________.onrender.com`
**API Endpoint:** `https://______________________.onrender.com/api`

---

## Documentation References

- **Main Guide**: `RENDER_DEPLOYMENT.md`
- **Quick Reference**: `RENDER_SETUP_NOTES.md`
- **Mobile App Update**: `MOBILE_APP_UPDATE.md`
- **Summary**: `DEPLOYMENT_SUMMARY.md`

---

**🎉 Congratulations! Your StudentHub API is now live on Render with PostgreSQL!**
