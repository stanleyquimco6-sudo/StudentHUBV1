# Render Free Tier Deployment - StudentHub Guide

This guide covers everything you need to know about deploying StudentHub on Render's free tier.

## 🆓 Free Tier Overview

Render offers a free tier with these specifications:

### Web Service (Backend API)
- **Memory**: 512 MB RAM
- **CPU**: Shared CPU
- **Storage**: None (ephemeral - resets daily)
- **Idle time**: Services spin down after 15 minutes of inactivity
- **Cost**: $0/month
- **Concurrency**: Limited

### PostgreSQL Database
- **Storage**: 1 GB (free tier limit)
- **Backups**: 7-day rolling backups
- **Cost**: $0/month if not used much

## ⚠️ Important Free Tier Limitations

### 1. **Services Spin Down (Critical!)**

After 15 minutes of no requests, your service goes to sleep:
- **What happens**: Web service stops running
- **First request after spin-down**: Takes 30-60 seconds (cold start)
- **Workaround**: Keep making requests to keep it awake

### 2. **Ephemeral Storage**

Your uploaded files don't persist:
- **Problem**: User uploads, logs, generated files get deleted daily
- **Solution**: Don't store files on the server; use cloud storage (optional)

### 3. **Limited Resources**

512 MB RAM shared with:
- Laravel application
- Database connection pool
- Running processes

**Impact**: May be slow with many concurrent users

### 4. **Data Size Limits**

- PostgreSQL: 1 GB free tier limit
- Logs: Rotate frequently
- Builds: May timeout on large dependencies

## ✅ What Works Well on Free Tier

Your StudentHub API is **perfect for free tier**:
- ✅ Small user base (personal/school project)
- ✅ No file uploads required
- ✅ Lightweight database operations
- ✅ Mostly read operations
- ✅ Perfect for testing and development

## 🚀 Deployment on Free Tier (Step by Step)

### Step 1: Create PostgreSQL (Free)

1. Go to https://render.com
2. Click **+ New** → **PostgreSQL**
3. Configure:
   - **Name**: `studenthub-db`
   - **Database**: `studenthub`
   - **User**: `studenthub_user`
   - **Region**: Choose closest to you
   - **PostgreSQL Version**: 15
   - **Datadog API Key**: Leave empty

4. Click **Create Database**
5. Wait for database to be ready
6. **Save these credentials**:
   - Internal Database URL
   - Database name
   - Username
   - Password
   - Host

### Step 2: Create Web Service (Free)

1. Click **+ New** → **Web Service**
2. Connect your GitHub repository
3. Configure:
   - **Name**: `studenthub-api`
   - **Environment**: `Docker`
   - **Region**: **SAME as PostgreSQL** (important!)
   - **Branch**: `main` or your default
   - **Build Command**: Leave empty (auto-detect)
   - **Start Command**: Leave empty
   - **Plan**: Select **Free**

4. Click **Create Web Service** (it will pause for environment variables)

### Step 3: Set Environment Variables (Critical!)

Add these to your Render web service:

```
APP_NAME=StudentHub
APP_ENV=production
APP_DEBUG=false
APP_KEY=base64:YOUR_KEY_FROM_php_artisan_key_generate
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

**IMPORTANT**: Replace with your actual values from Step 1!

### Step 4: Deploy

1. Click **Create Web Service**
2. Render starts building from your Dockerfile
3. Watch the build logs (may take 2-5 minutes)
4. Once deployed, you get a URL like: `https://studenthub-api-xxxx.onrender.com`

### Step 5: Run Migrations

1. In Render dashboard, go to your web service
2. Click **Shell** tab
3. Run:
   ```bash
   php artisan migrate --force
   ```
4. Wait for all migrations to complete
5. Close shell

### Step 6: Test the API

```bash
# Test health endpoint
curl https://your-service-name.onrender.com/health

# Should return:
# {"status":"healthy","timestamp":"2024-01-15T10:30:00+00:00"}
```

## 🔄 Dealing with Spin-Down

### Understanding Spin-Down

When your service hasn't received requests for 15 minutes:
1. Render stops the container
2. First request triggers restart (30-60 second delay)
3. Subsequent requests are fast

### Solution 1: Keep It Awake (Recommended)

Create a free monitoring service to ping your API every 10 minutes:

**Using Uptime Robot (Free)**:
1. Go to https://uptimerobot.com (free account)
2. Click **+ Add New Monitor**
3. Configure:
   - **Monitor Type**: HTTP(s)
   - **Friendly Name**: `StudentHub Health Check`
   - **URL**: `https://your-service.onrender.com/health`
   - **Monitoring Interval**: 5 minutes
   - **Status Page**: Yes (optional, see public status)

4. Click **Create Monitor**

This keeps your service awake and provides uptime tracking!

### Solution 2: Tell Users About Delay

In your mobile app, show a loading message on first login:
```javascript
// First request might be slow (up to 60 seconds)
showAlert("Connecting to server... this may take a moment");
```

### Solution 3: Upgrade Later

When you're ready, Render starter plan is $7/month:
- Always-on (no spin-down)
- More resources
- Professional monitoring

## 📊 Monitoring Free Tier

### Check Service Health

In Render dashboard:
- **Logs**: View real-time application logs
- **Metrics**: CPU, memory, network usage
- **Events**: Deployment history, restart logs

### Common Issues

**Service keeps crashing?**
- Check logs for errors
- May be memory limit (512 MB)
- Laravel might be too slow to start

**Database connection fails?**
- Verify all DB environment variables
- Ensure PostgreSQL is in same region
- Use internal URL (ends with `.internal`)

**Slow responses?**
- Expected on free tier
- May be memory constrained
- Too many concurrent users

## 🧹 Free Tier Maintenance

### Daily Tasks (Optional)

```bash
# In Render Shell, check disk usage:
du -sh storage/logs/
du -sh bootstrap/cache/

# Clear old logs (logs auto-rotate, but just in case):
php artisan logs:clear

# Check database size:
# Log into PostgreSQL and run:
SELECT pg_size_pretty(pg_database_size('studenthub'));
```

### Weekly Tasks

1. Check Render dashboard metrics
2. Monitor uptime on UptimeRobot
3. Review logs for errors
4. Test API endpoints manually

## 💰 Cost Analysis

### Free Tier
- PostgreSQL: $0
- Web Service: $0
- Uptime monitoring (optional): $0
- **Total: $0/month**

### Limitations at $0
- 15-minute spin-down
- 512 MB RAM shared
- 1 GB database
- Shared CPU
- No guaranteed uptime

## 📱 Mobile App Considerations

### For Testing on Free Tier

**Best approach**:
1. Deploy on free tier first
2. Test locally (keep app running)
3. Upgrade to paid if needed

**Potential issues**:
- First user login may take 60 seconds
- Multiple concurrent users may be slow
- File uploads won't persist

### Code Adjustments (Optional)

Add timeout handling in your mobile app:

```javascript
// Increase timeout for first requests
const api = axios.create({
  baseURL: API_URL,
  timeout: 60000, // 60 seconds (for cold start)
});

// Show loading indicator
showLoadingIndicator("Connecting to server...");
```

## 🆙 When to Upgrade

Consider upgrading from free to Starter plan ($7/month) when:

- You want always-on service (no 15-min spin-down)
- Your database grows beyond 1 GB
- You have more than 5-10 concurrent users
- You need file uploads to persist
- You want better performance
- You need automated backups

## 🔧 Troubleshooting Free Tier

### Issue: "502 Bad Gateway" or service not responding

**Causes**:
- Service is spinning down
- Restarting (normal)
- Memory limit exceeded
- Database connection issue

**Solutions**:
- Wait 1 minute for service to restart
- Check logs in Render dashboard
- Verify database connection variables
- Increase request timeout

### Issue: "Connection timeout" from mobile app

**Likely cause**: First request after spin-down

**Solution**:
- Tell users first request is slow
- Use UptimeRobot to keep service warm
- Implement retry logic in mobile app

### Issue: Database full (can't insert data)

**Cause**: 1 GB free tier limit reached

**Solutions**:
1. Delete old data you don't need
2. Upgrade to paid tier (1 GB → unlimited)
3. Archive old data elsewhere

### Issue: Build timeout or fails

**Cause**: Limited build resources

**Solutions**:
1. Check composer.json for unnecessary packages
2. Remove dev dependencies if not needed
3. Try deploying again (may work on retry)

## ✅ Free Tier Checklist

Before going live:

- [ ] PostgreSQL created and running
- [ ] Web service deployed successfully
- [ ] All environment variables set correctly
- [ ] Migrations ran without errors
- [ ] Health endpoint responds: `/health`
- [ ] Can register new user
- [ ] Can login successfully
- [ ] Can create tasks/notes/etc.
- [ ] UptimeRobot monitoring set up (optional but recommended)
- [ ] Mobile app API URL updated
- [ ] Mobile app tested thoroughly
- [ ] Understand 15-minute spin-down limitation
- [ ] Logs checked for errors
- [ ] Ready for production use

## 📚 Free Tier Best Practices

1. **Monitor regularly**: Check logs weekly
2. **Keep service warm**: Use UptimeRobot or similar
3. **Educate users**: Let them know first request is slow
4. **Plan for growth**: Have upgrade plan ready
5. **Backup data**: PostgreSQL free tier has 7-day backups
6. **Handle errors gracefully**: Mobile app should retry on timeout
7. **Test thoroughly**: Free tier can be unpredictable
8. **Document limits**: Remind yourself of constraints

## 🚀 Scaling Path

### Phase 1: Free Tier (Current)
- Perfect for learning and testing
- Suitable for small user base
- $0/month

### Phase 2: Render Starter ($7/month)
- When you have more users
- Always-on service
- More reliable

### Phase 3: Render Standard ($25+/month)
- Higher traffic
- More resources
- Better performance

### Phase 4: Custom Infrastructure
- Large scale
- Multiple services
- Kubernetes, etc.

## 🎯 Recommended Setup for Free Tier

1. ✅ Deploy on free tier
2. ✅ Set up UptimeRobot monitoring
3. ✅ Test mobile app thoroughly
4. ✅ Share with limited users first
5. ✅ Monitor performance and costs
6. ✅ Upgrade when needed

## 📞 Support & Help

**Free Tier Support**:
- Render community forums
- Render documentation
- GitHub issues
- Stack Overflow

**When to contact support**:
- Build failures
- Service keeps crashing
- Database connection issues
- Unexpected charges

## Final Notes

Free tier is **excellent for StudentHub** because:
- Student project (not production enterprise)
- Small user base (class or school)
- Learning and testing
- No file uploads (data only)
- Perfect for MVP testing

**You can go live on free tier right now. No paid plan needed to start!**

If you later need more users or features, upgrading is just a few clicks away.

---

**Next Steps**:
1. Create PostgreSQL on Render (free)
2. Create Web Service (free)
3. Set environment variables
4. Deploy
5. Run migrations
6. Test
7. Update mobile app
8. Set up UptimeRobot (optional)
9. Go live!

**You're all set for free tier deployment!** 🚀
