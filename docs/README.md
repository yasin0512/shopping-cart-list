# 🛒 Shopping Cart — Full-Stack Demo

A complete shopping cart web application built to demonstrate full-stack development skills.  
**Backend:** Python · FastAPI · SQLite  
**Frontend:** HTML · CSS · Vanilla JavaScript

---

## Features

- Add items to cart (name, price, quantity)
- View all cart items in a live-updating table
- Edit item quantity with `+` / `−` buttons or direct input
- Remove individual items
- Clear the entire cart
- Automatic subtotal calculation per item (`price × quantity`)
- Automatic total price calculation across all items

---

## Tech Stack

| Layer    | Technology       |
|----------|-----------------|
| Backend  | Python 3.11, FastAPI, Uvicorn |
| Database | SQLite (via SQLAlchemy ORM) |
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Docs     | Markdown |

---

## Project Structure

```
shopping-cart-simple/
│
├── backend/
│   ├── main.py          # FastAPI app & all API endpoints
│   ├── database.py      # SQLite connection & session setup
│   ├── models.py        # SQLAlchemy ORM model (items table)
│   ├── schemas.py       # Pydantic request/response schemas
│   └── requirements.txt
│
├── frontend/
│   ├── index.html       # Main page structure
│   ├── style.css        # All styling
│   └── app.js           # API calls & dynamic rendering
│
└── docs/
    ├── README.md        # This file
    ├── API_DOC.md       # API endpoint documentation
    ├── USER_GUIDE.md    # How to use the app
    └── DEPLOYMENT.md    # Free hosting instructions
```

---

## How to Run Locally

### Prerequisites
- Python 3.9 or higher
- A modern web browser

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/shopping-cart-simple.git
cd shopping-cart-simple
```

### 2. Set up the backend
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

The backend will start at `http://127.0.0.1:8000`  
Interactive API docs are available at `http://127.0.0.1:8000/docs`

### 3. Open the frontend
Open `frontend/index.html` in your browser directly, or use a simple HTTP server:

```bash
cd ../frontend
python -m http.server 5500
```

Then visit `http://localhost:5500`

> **Note:** The frontend is pre-configured to call `http://127.0.0.1:8000`.  
> Change the `API_BASE` variable in `app.js` for deployment.

---

## How to Deploy

See [DEPLOYMENT.md](DEPLOYMENT.md) for step-by-step free hosting instructions using:
- **Backend:** Render (free tier)
- **Frontend:** GitHub Pages

---

## Screenshots

> Add screenshots here after running the project.

| Add Item Form | Cart with Items |
|:---:|:---:|
| *(screenshot)* | *(screenshot)* |

---

## API Documentation

See [API_DOC.md](API_DOC.md) for all endpoints, request/response examples.

---

## License

MIT — free to use and modify for learning purposes.
