# Deployment Guide - Family Meal Planner

## Quick Temporary Hosting (Today)

### Option 1: Netlify Drop (Fastest - 2 minutes)
1. Go to https://app.netlify.com/drop
2. Drag your entire project folder there
3. Get instant live URL
4. Optional: Create account to keep it online permanently

### Option 2: GitHub Pages (5-10 minutes)
1. Create a new repository on GitHub (e.g., `meal-planner`)
2. Upload all files (`index.html`, `app.js`, `Recipes/` folder, `README.md`)
3. Go to Settings → Pages
4. Select branch (main/master) and save
5. Site will be live at `yourusername.github.io/meal-planner`

### Option 3: Vercel (Similar to Netlify)
1. Sign up at vercel.com
2. Install Vercel CLI or connect GitHub repo
3. Deploy with one command

---

## Home Server Setup (Future - Linux Desktop)

### Prerequisites
- Fresh Linux install (Ubuntu/Debian recommended for beginners)
- New HDD installed and formatted
- Static IP or Dynamic DNS (for external access)

### Step 1: Install Nginx
```bash
sudo apt update
sudo apt install nginx
sudo systemctl start nginx
sudo systemctl enable nginx
```

### Step 2: Deploy Your Files
```bash
# Create web directory
sudo mkdir -p /var/www/meal-planner

# Copy your files
cp -r * /var/www/meal-planner/

# Set permissions
sudo chown -R $USER:$USER /var/www/meal-planner
sudo chmod -R 755 /var/www/meal-planner
```

### Step 3: Configure Nginx Site
Create config file: `/etc/nginx/sites-available/meal-planner`

```nginx
server {
    listen 80;
    server_name your-domain-or-ip.com;

    root /var/www/meal-planner;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }

    # Enable gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml;
}
```

Enable the site:
```bash
sudo ln -s /etc/nginx/sites-available/meal-planner /etc/nginx/sites-enabled/
sudo nginx -t  # Test config
sudo systemctl reload nginx
```

### Step 4: Access Your App
- **Local network**: `http://your-server-ip` (e.g., `http://192.168.1.100`)
- **External access**: Port forward 80 on router + Dynamic DNS (No-IP, DuckDNS)

---

## Future: Adding Backend for Cross-Device Sync

### Recommended Architecture
```
Frontend (your current app) ←→ API Server ←→ Database
     index.html/app.js        Node.js/Python    SQLite/PostgreSQL
```

### Option A: Node.js + Express + SQLite (Lightweight)
- Easy to deploy on same server
- Good for small-scale family use
- Minimal dependencies

### Option B: Python + FastAPI + PostgreSQL
- More robust, better for scaling
- Great if you want ML features later

### Data Sync Features Needed
1. User authentication (family members)
2. Recipe CRUD API endpoints
3. Meal plan sync
4. Shopping list collaboration
5. Real-time updates (WebSockets optional)

---

## Security Considerations for Home Server

- Use HTTPS (Let's Encrypt): `sudo apt install certbot python3-certbot-nginx`
- Firewall: `sudo ufw enable && sudo ufw allow 'Nginx Full'`
- Regular backups of `/var/www/meal-planner` and database
- Consider reverse proxy if exposing to internet

---

## Next Steps Checklist

**Immediate:**
- [ ] Deploy to Netlify/GitHub Pages for testing
- [ ] Test on different devices (phone, tablet, desktop)

**Before Home Server:**
- [ ] Install Linux on old desktop
- [ ] Set up Nginx following guide above
- [ ] Configure router port forwarding (if needed)

**Backend Development:**
- [ ] Design database schema for recipes/meals/users
- [ ] Build API endpoints
- [ ] Update frontend to use API instead of localStorage
- [ ] Add user authentication

---

## Need Help?

For any step above, I can help you:
- Set up the temporary hosting right now
- Prepare your app for backend integration
- Write the backend code when you're ready (see [`backend/API-README.md`](backend/API-README.md))
- Troubleshoot Linux/server issues
