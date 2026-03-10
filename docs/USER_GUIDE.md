# User Guide

This guide explains how to use the Shopping Cart demo application.

---

## Adding an Item

1. Find the **Add Item** section at the top of the page.
2. Fill in the three fields:
   - **Product Name** — e.g. `Apple`
   - **Unit Price ($)** — e.g. `10.00`
   - **Quantity** — e.g. `3`
3. Click **Add to Cart** (or press **Enter**).
4. The item appears in the cart list below instantly.
5. The stats bar updates to reflect the new item count, total units, and total price.

---

## Editing Quantity

**Option A — Use the +/− buttons:**
- Click `+` to increase the quantity by 1.
- Click `−` to decrease by 1 (minimum is 1).

**Option B — Type directly:**
- Click the number shown between the buttons.
- Type a new value and click elsewhere to confirm.

The subtotal for that item and the overall total update automatically.

---

## Removing an Item

- Click the **✕** button on the right side of any item row.
- The item slides out and the total is recalculated immediately.

---

## Clearing the Entire Cart

- Click the **Clear** button at the top right of the cart list.
- A confirmation dialog will appear — click **OK** to confirm.
- All items are removed and the total resets to `$0.00`.

---

## Viewing the Full Order Summary

- Click the **View Full Order** button at the bottom of the page.
- A receipt modal opens showing:
  - Every item with its quantity and subtotal
  - The overall total price
  - The current date and time
- Click **← Back to Shopping** or press **ESC** to close.

---

## Stats Bar

The three cards below the Add Item form always show the current state of your cart:

| Card | Description |
|------|-------------|
| Products | Number of distinct items in the cart |
| Total Units | Sum of all quantities |
| Total Price | Sum of all subtotals |
