# Deployment Guide

Free hosting setup: **GitHub Pages** (frontend) + **Render** (backend)

---

## Part 1 — Frontend: GitHub Pages

The frontend demo is a single HTML file and requires no build step.

### Steps

1. Push your repository to GitHub and set it to **Public**.
2. Go to your repo → **Settings → Pages**.
3. Under **Build and deployment**:
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/ (root)`
4. Click **Save**.
5. Wait about 30 seconds. Your site will be live at:
   ```
   https://YOUR_USERNAME.github.io/shopping-cart-list/
   ```

---

## Part 2 — Backend: Render (Free Tier)

Render hosts Python web services for free.

### Step 1 — Add a `render.yaml` to your repository root

```yaml
services:
  - type: web
    name: shopping-cart-api
    env: python
    buildCommand: pip install -r backend/requirements.txt
    startCommand: cd backend && uvicorn main:app --host 0.0.0.0 --port $PORT
```

### Step 2 — Create a new Web Service on Render

1. Sign up at [https://render.com](https://render.com).
2. Click **New → Web Service**.
3. Connect your GitHub account and select your repository.
4. Set the following:
   - **Environment:** Python 3
   - **Build Command:** `pip install -r backend/requirements.txt`
   - **Start Command:** `cd backend && uvicorn main:app --host 0.0.0.0 --port $PORT`
5. Click **Create Web Service**.

Your backend will deploy to a URL like:
```
https://shopping-cart-api.onrender.com
```

### Step 3 — Connect Frontend to Backend

Open `index.html` (root) and find this line near the top of the `<script>` section:

```javascript
// Demo mode — runs without a backend
// const API_BASE = "https://your-app.onrender.com";
```

Uncomment and update `API_BASE` to your Render URL, then push:

```javascript
const API_BASE = "https://shopping-cart-api.onrender.com";
```

---

## Free Tier Limitations

| Service | Limitation |
|---------|------------|
| GitHub Pages | Static files only — no server-side code |
| Render | Free instances spin down after 15 min of inactivity. First request after idle may take 30–60 seconds to wake up. |
| SQLite on Render | Data is stored on an ephemeral disk and resets on each redeploy. For persistent storage, consider Render's free PostgreSQL add-on. |

---

## Local vs Production Settings

| Setting | Local Development | Production |
|---------|-------------------|------------|
| `API_BASE` | Not needed (demo runs in-browser) | `https://your-app.onrender.com` |
| Database | `./cart.db` local file | Ephemeral SQLite on Render |
| CORS `allow_origins` | `"*"` | Set to your GitHub Pages domain |
