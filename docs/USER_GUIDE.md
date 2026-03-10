# User Guide

This guide explains how to use the Shopping Cart web application.

---

## How to Add an Item

1. Locate the **Add Item** panel on the left side of the page.
2. Fill in the three fields:
   - **Product Name** — e.g. `Apple`
   - **Unit Price ($)** — e.g. `10.00`
   - **Quantity** — e.g. `3`
3. Click **Add to Cart**.
4. The item appears instantly in the cart table on the right.
5. The **Subtotal** column shows `price × quantity` (e.g. `$30.00`).

---

## How to Edit Quantity

There are two ways to change an item's quantity:

**Option A — Use the +/− buttons:**
- Click `+` next to the quantity to increase by 1.
- Click `−` to decrease by 1 (minimum is 1).

**Option B — Type directly:**
- Click the number in the Quantity column.
- Type a new value and press `Tab` or click elsewhere.

The **Subtotal** and **Total Price** update automatically after any change.

---

## How to Remove an Item

- Click the **Remove** button in the Actions column of the item you want to delete.
- The item is removed and the total is recalculated instantly.

---

## How to Clear the Entire Cart

- Click the **🗑 Clear Cart** button at the bottom right of the cart.
- A confirmation dialog will appear — click **OK** to confirm.
- All items are removed and the total resets to `$0.00`.

---

## How to View the Total Price

The **Total Price** is always visible at the bottom of the cart panel.  
It is automatically recalculated whenever you:
- Add an item
- Edit a quantity
- Remove an item
- Clear the cart

---

## API Status Indicator

At the bottom of the Add Item form, you will see a small status dot:

- 🟢 **Green dot** — Backend API is running and connected.
- 🔴 **Red dot** — API is offline. Start the backend with `uvicorn main:app --reload`.
