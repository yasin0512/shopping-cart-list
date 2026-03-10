# 🛒 Shopping Cart — Full-Stack Demo

A complete shopping cart web application built to demonstrate full-stack development skills.

**Live Demo →** `https://YOUR_USERNAME.github.io/shopping-cart-list/`

---

## Project Structure

```
shopping-cart-list/
│
├── index.html              ← GitHub Pages entry point (Demo page)
│
├── frontend/
│   └── index.html          ← Frontend demo (same as root)
│
├── backend/
│   ├── main.py             ← FastAPI app & all API endpoints
│   ├── database.py         ← SQLite connection setup
│   ├── models.py           ← SQLAlchemy ORM model
│   ├── schemas.py          ← Pydantic validation schemas
│   └── requirements.txt    ← Python dependencies
│
└── docs/
    ├── API_DOC.md          ← API endpoint documentation
    ├── DEPLOYMENT.md       ← Deployment instructions
    ├── USER_GUIDE.md       ← User operation guide
    └── README.md           ← Docs index
```

---

## Tech Stack

| Layer    | Technology |
|----------|------------|
| Backend  | Python · FastAPI · Uvicorn |
| Database | SQLite (via SQLAlchemy ORM) |
| Frontend | HTML5 · CSS3 · Vanilla JavaScript |

---

## Features

- Add items to cart with name, unit price, and quantity
- Live stats: item count, total units, and total price update instantly
- Increase or decrease quantity per item, or remove it entirely
- Clear the entire cart with one click
- Click "View Full Order" to open a receipt modal with a complete order summary

---

## Running the Backend Locally

```bash
# 1. Navigate to the backend folder
cd backend

# 2. Install dependencies (Python 3.9+)
pip install -r requirements.txt

# 3. Start the API server
uvicorn main:app --reload
```

Once running:
- API base URL: `http://127.0.0.1:8000`
- Interactive Swagger UI: `http://127.0.0.1:8000/docs`

> The frontend demo works **without the backend**. All data is stored in browser memory.  
> To connect the frontend to the backend, change `API_BASE` in `frontend/index.html` to `http://127.0.0.1:8000`.

---

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/items` | Get all cart items |
| `POST` | `/items` | Add a new item |
| `PUT` | `/items/{id}` | Update item quantity |
| `DELETE` | `/items/{id}` | Remove a single item |
| `DELETE` | `/items` | Clear the entire cart |
| `GET` | `/total` | Get total price |

For full documentation see [docs/API_DOC.md](docs/API_DOC.md)

---

## Deployment

1. Push the repo to GitHub (set to **Public**)
2. Go to **Settings → Pages → Branch:** `main` → **Folder:** `/ (root)` → **Save**
3. Live in ~30 seconds at `https://YOUR_USERNAME.github.io/shopping-cart-list/`

For backend deployment on Render (free tier), see [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)
