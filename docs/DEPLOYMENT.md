# Deployment Guide

Free hosting: **Render** (backend) + **GitHub Pages** (frontend)

---

## Part 1 — Deploy Backend to Render

Render offers a free tier that can host Python/FastAPI applications.

### Step 1: Prepare your repository

Make sure your project is pushed to a public GitHub repository.

Add a `render.yaml` file to the root of your repository:

```yaml
services:
  - type: web
    name: shopping-cart-api
    env: python
    buildCommand: pip install -r backend/requirements.txt
    startCommand: cd backend && uvicorn main:app --host 0.0.0.0 --port $PORT
    envVars:
      - key: PYTHON_VERSION
        value: 3.11.0
```

Also add a `Procfile` (optional but supported):
```
web: cd backend && uvicorn main:app --host 0.0.0.0 --port $PORT
```

### Step 2: Sign up and create a new Web Service on Render

1. Go to [https://render.com](https://render.com) and sign up for free.
2. Click **New → Web Service**.
3. Connect your GitHub account and select your repository.
4. Configure the service:
   - **Environment:** Python 3
   - **Build Command:** `pip install -r backend/requirements.txt`
   - **Start Command:** `cd backend && uvicorn main:app --host 0.0.0.0 --port $PORT`
5. Click **Create Web Service**.

Render will build and deploy your backend. You will receive a URL like:
```
https://shopping-cart-api.onrender.com
```

### Step 3: Note your backend URL

Copy the URL — you will need it in the next step.

---

## Part 2 — Deploy Frontend to GitHub Pages

### Step 1: Update the API URL in `app.js`

Open `frontend/app.js` and change `API_BASE`:

```javascript
// Before (local development)
const API_BASE = "http://127.0.0.1:8000";

// After (production — replace with your actual Render URL)
const API_BASE = "https://shopping-cart-api.onrender.com";
```

Commit and push this change.

### Step 2: Enable GitHub Pages

1. Go to your GitHub repository.
2. Click **Settings → Pages**.
3. Under **Source**, select **Deploy from a branch**.
4. Select the `main` branch and set the folder to `/` (root) or `/frontend` if your repo root is the frontend folder.
5. Click **Save**.

GitHub will provide a URL like:
```
https://YOUR_USERNAME.github.io/shopping-cart-simple/frontend/
```

### Step 3: Test the deployment

Open the GitHub Pages URL in your browser.  
The status dot should turn green if the backend on Render is running.

---

## CORS Note

The backend already has CORS enabled for all origins:

```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    ...
)
```

For production security, replace `"*"` with your GitHub Pages URL:
```python
allow_origins=["https://YOUR_USERNAME.github.io"],
```

---

## Important: Free Tier Limitations

| Service | Limitation |
|---------|-----------|
| Render  | Free instances spin down after 15 minutes of inactivity. The first request after idle may take 30–60 seconds. |
| GitHub Pages | Static files only — no server-side logic. |
| SQLite  | Data is stored on Render's ephemeral disk. It resets when the service redeploys. For persistent data, consider PostgreSQL (also free on Render). |

---

## Local Development vs Production

| Setting         | Local                        | Production                              |
|-----------------|------------------------------|-----------------------------------------|
| `API_BASE`      | `http://127.0.0.1:8000`     | `https://your-app.onrender.com`        |
| Database        | `./cart.db` (local file)    | Ephemeral SQLite on Render             |
| CORS origins    | `"*"` (open)                | Set to your GitHub Pages domain        |
