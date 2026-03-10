# 🛒 Shopping Cart — Full-Stack Demo

一個完整的購物車 Web 應用，用於展示全端開發技能。

**Live Demo →** `https://YOUR_USERNAME.github.io/shopping-cart-list/`

---

## 專案結構

```
shopping-cart-list/
│
├── index.html              ← GitHub Pages 入口（Demo 頁）
│
├── frontend/
│   └── index.html          ← 前端 Demo（同上）
│
├── backend/
│   ├── main.py             ← FastAPI 應用 + 全部 API 端點
│   ├── database.py         ← SQLite 連線設定
│   ├── models.py           ← SQLAlchemy ORM 資料模型
│   ├── schemas.py          ← Pydantic 驗證 Schema
│   └── requirements.txt    ← Python 套件清單
│
└── docs/
    ├── API_DOC.md          ← API 端點文件
    ├── DEPLOYMENT.md       ← 部署說明
    ├── USER_GUIDE.md       ← 使用者操作說明
    └── README.md           ← 文件索引
```

---

## Tech Stack

| 層次 | 技術 |
|------|------|
| Backend  | Python · FastAPI · Uvicorn |
| Database | SQLite（via SQLAlchemy ORM）|
| Frontend | HTML5 · CSS3 · Vanilla JavaScript |

---

## 功能

- 輸入商品名稱、單價、數量加入購物車
- 即時顯示件數、總數量、總金額
- 每項商品可增減數量或移除
- 一鍵清空購物車
- 點擊「查看完整訂單清單」跳出收據 Modal

---

## 本地執行後端

```bash
# 1. 進入後端資料夾
cd backend

# 2. 安裝相依套件（Python 3.9+）
pip install -r requirements.txt

# 3. 啟動 API Server
uvicorn main:app --reload
```

啟動後：
- API 根目錄：`http://127.0.0.1:8000`
- Swagger UI（互動文件）：`http://127.0.0.1:8000/docs`

> 前端 Demo 頁面**不需要後端**即可運作，資料存在瀏覽器記憶體中。

---

## API 端點總覽

| Method | Path | 說明 |
|--------|------|------|
| `GET` | `/items` | 取得所有購物車商品 |
| `POST` | `/items` | 新增商品 |
| `PUT` | `/items/{id}` | 更新商品數量 |
| `DELETE` | `/items/{id}` | 刪除單項商品 |
| `DELETE` | `/items` | 清空購物車 |
| `GET` | `/total` | 取得總金額 |

完整 API 說明請見 [docs/API_DOC.md](docs/API_DOC.md)

---

## GitHub Pages 部署

1. Push 整個 repo 到 GitHub（Public）
2. Settings → Pages → Branch: `main` → Folder: `/ (root)` → Save
3. 約 30 秒後 demo 網址上線：`https://YOUR_USERNAME.github.io/shopping-cart-list/`