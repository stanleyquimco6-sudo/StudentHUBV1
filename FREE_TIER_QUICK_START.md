# Render Free Tier - Quick Start (5 Minutes)

You can deploy StudentHub completely free on Render. Here's the fastest path.

## 🎯 Free Tier Basics

| Feature | Free Tier |
|---------|-----------|
| Cost | $0/month |
| Web Service | 512 MB RAM, shared CPU |
| PostgreSQL | 1 GB storage |
| Spin-down | After 15 min inactivity |
| Perfect for | Testing, school projects, small groups |

**Bottom line**: Free tier is great for StudentHub! Small database, no uploads, perfect for learning.

## ⚡ 5-Minute Deployment

### 1. Generate APP_KEY (Local - 1 min)

```bash
cd backend
php artisan key:generate --show
```

**Save the output** (looks like `base64:xxxxxxxx=`)

### 2. Create PostgreSQL (Render - 2 min)

1. Go to https://render.com
2. Click **+ New** → **PostgreSQL**
3. Fill in:
   - Name: `studenthub-db`
   - Database: `studenthub`
   - User: `studenthub_user`
4. Click **Create**
5. **Wait and save these**:
   - Internal URL (dpg-xxx.internal)
   - Database name, user, password

### 3. Create Web Service (Render - 2 min)

1. Click **+ New** → **Web Service**
2. Connect your GitHub repo
3. Set:
   - Name: `studenthub-api`
   - Environment: **Docker**
   - Region: **Same as PostgreSQL**
   - Plan: **Free**
4. Click **Create** (pauses for vars)

### 4. Add Environment Variables (1 min)

Paste these (replace with YOUR values):

```
APP_NAME=StudentHub
APP_ENV=production
APP_DEBUG=false
APP_KEY=base64:xxxxxxxxxxxx=
APP_URL=https://your-service.onrender.com
DB_CONNECTION=pgsql
DB_HOST=dpg-xxx.internal
DB_PORT=5432
DB_DATABASE=studenthub
DB_USERNAME=studenthub_user
DB_PASSWORD=your_password
LOG_CHANNEL=single
QUEUE_CONNECTION=database
SESSION_DRIVER=database
CACHE_STORE=database
```

Click **Deploy**

### 5. Wait & Migrate (2 min)

1. Wait for deployment to finish
2. Click **Shell** in your service
3. Run: `php artisan migrate --force`
4. Done!

**Total: ~15 minutes to live API** ✅

## 🧊 Understanding Spin-Down (Important!)

After 15 minutes of no requests:
- Your service goes to sleep
- First request takes 30-60 seconds
- Subsequent requests are fast

### Keep It Awake (Free)

Use https://uptimerobot.com (free account):
1. Add new monitor
2. URL: `https://your-service.onrender.com/health`
3. Check every 5 minutes
4. Done - service stays warm!

## 📱 Update Mobile App

Replace your API URL:

```javascript
// OLD (local)
const API_URL = 'http://192.168.x.x:8000/api';

// NEW (Render)
const API_URL = 'https://your-service-name.onrender.com/api';
```

Rebuild your APK and install.

## ✅ Test It Works

```bash
# Test health endpoint
curl https://your-service-name.onrender.com/health

# Try registering
curl -X POST https://your-service-name.onrender.com/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","password":"password123","password_confirmation":"password123"}'
```

## 🚨 Free Tier Gotchas

| Issue | What Happens | Solution |
|-------|-------------|----------|
| 15-min spin-down | First request slow | Use UptimeRobot to ping |
| 512 MB RAM | May be tight | Don't store files, keep light |
| 1 GB database | Storage limit | Don't store images/uploads |
| Ephemeral storage | Files deleted daily | Use cloud storage if needed |
| Shared CPU | May be slow | Expected, works fine for testing |

## 💚 What Works Great on Free

✅ User registration & login
✅ Create/read/update tasks
✅ Store notes and grades
✅ Student data and sessions
✅ Perfect for class project
✅ Perfect for personal use

## 📊 Monitoring

Go to your Render dashboard:
- **Logs**: See what's happening
- **Metrics**: CPU, memory, network
- **Events**: Deployments, restarts

## 🆙 When to Upgrade

**Stay free if**:
- You're the only user
- You're testing/learning
- Using with a small class
- Want $0/month

**Upgrade to Starter ($7/mo) if**:
- You want always-on (no 15-min spin-down)
- You have 10+ concurrent users
- You need file uploads to persist
- You want better performance

## 🎯 That's It!

You're done. Your StudentHub API is live on Render, completely free.

### Next Steps

1. ✅ Deployment complete
2. ✅ Mobile app updated
3. ✅ Ready to use!

### Common First Questions

**Q: Why is first request slow?**
A: Free tier spins down after 15 min. Use UptimeRobot to keep warm.

**Q: Can I store images?**
A: Not on free tier (deleted daily). Use cloud storage if needed.

**Q: What if I get more users?**
A: Upgrade to paid tier ($7/mo) - instant, no downtime.

**Q: Is free tier reliable?**
A: Yes for testing/small groups. For production, use paid tier.

**Q: What's the data limit?**
A: 1 GB PostgreSQL. Perfect for tasks, notes, grades (text data).

## 🚀 You're Ready

Your StudentHub is now live at:

```
https://your-service-name.onrender.com/api
```

Connected to PostgreSQL.
Running on free tier.
No credit card needed.

**Enjoy!** 🎉

---

For detailed info, see: `RENDER_FREE_TIER_GUIDE.md`
