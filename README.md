# 🛒 Shopping Cart — Full-Stack Project

> **Live Demo (GitHub Pages):** 前端 demo 頁面可直接在瀏覽器使用，無需後端  
> **Full Version:** 後端 FastAPI + SQLite 提供完整 REST API

---

## 專案架構

```
shopping-cart-simple/
├── frontend/
│   └── index.html          ← 單一 HTML 檔，GitHub Pages 直接使用
├── backend/
│   ├── main.py             ← FastAPI 應用程式 + 全部 API 端點
│   ├── database.py         ← SQLite 連線
│   ├── models.py           ← SQLAlchemy ORM 資料模型
│   ├── schemas.py          ← Pydantic 驗證
│   └── requirements.txt
└── docs/
    ├── API_DOC.md
    └── DEPLOYMENT.md
```

---

## Tech Stack

| 層次 | 技術 |
|------|------|
| Backend | Python 3.11, FastAPI, Uvicorn |
| Database | SQLite (via SQLAlchemy) |
| Frontend | HTML5 · CSS3 · Vanilla JavaScript |

---

## 本地執行步驟

### Step 1 — 啟動後端

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

後端跑在 `http://127.0.0.1:8000`  
API 文件（Swagger UI）：`http://127.0.0.1:8000/docs`

### Step 2 — 開啟前端

直接用瀏覽器打開 `frontend/index.html` 即可。

> 前端 demo 頁面本身就可以獨立運作（不需後端）  
> 如果要讓前端接後端 API，在 `app.js` 裡把 `API_BASE` 改成 `http://127.0.0.1:8000`

---

## GitHub Pages Demo 部署

1. Push 整個 repo 到 GitHub
2. Settings → Pages → Source: `main` branch → `/frontend` folder
3. 完成！網址為 `https://YOUR_USERNAME.github.io/shopping-cart-simple/`

---

## API 端點

| Method | Path | 說明 |
|--------|------|------|
| GET | `/items` | 取得所有商品 |
| POST | `/items` | 新增商品 |
| PUT | `/items/{id}` | 更新數量 |
| DELETE | `/items/{id}` | 刪除單項 |
| DELETE | `/items` | 清空購物車 |
| GET | `/total` | 取得總金額 |
