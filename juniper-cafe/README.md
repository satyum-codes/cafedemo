# Juniper café: customer and staff websites

| Website | Address | Who uses it |
|---|---|---|
| Customer | `/` | Guests, after scanning the table QR code |
| Staff | `/staff` | Kitchen, waiters, manager (PIN needed) |

## Run it in your café

1. Install **Node.js** (the LTS version) from https://nodejs.org on one computer. It stays switched on while the café is open.
2. Unzip this folder. Open a terminal (Command Prompt on Windows) inside it.
3. Type `node server.js` and press Enter. If Windows asks about the firewall, allow it on private networks.
4. The window shows the addresses. Use the one with numbers, such as `http://192.168.1.5:3000/`, on phones and tablets on the **same Wi-Fi**. `localhost` works only on that computer.
5. Open `.../staff`, sign in with PIN **1234**, and **change the PIN** in Settings.
6. In **QR codes**, check the address is the numbers one, then **Print all** and put a code on each table.

Ask your router to always give that computer the same address, or the printed QR codes will stop working when it changes.

Do not share your staff Wi-Fi more widely than needed: on a local network the connection is not encrypted (no HTTPS).

## Try it without installing anything

Open `public/index.html` and `public/staff.html` in the same browser. This is **demo mode**: data stays in that browser, and other phones see nothing.

## Staff site

| Page | What you can do |
|---|---|
| Overview | Today's collection, unpaid amount, best sellers, payments by method |
| Kitchen | Move orders New → Preparing → Ready → Served, cancel, remove an item, print a kitchen ticket |
| Tables | See each table, take an order, move tables, give a discount, take payment, print the bill |
| Alerts | Water, cleaning and bill requests |
| Menu | Add, edit, delete, mark sold out |
| Bookings | Confirm, seat, cancel, add by phone |
| Bills | Past bills by date, reprint, export to Excel (CSV) |
| Offers | Create and switch off discount codes |
| QR codes | Print table codes |
| Settings | Café details, GST, number of tables, PIN, backup and restore |

## Your data

Everything is saved in `data.json` next to `server.js`. Download a backup from Settings often.

**Forgot the PIN?** Stop the server and run `node server.js --reset-pin`. The PIN becomes 1234 and your data is kept.

## Putting it on the internet

You need a host that runs Node.js, gives HTTPS, and **keeps files after a restart** (some free hosts erase them, which would delete your orders). Set the `STAFF_PIN` setting before the first start.

Note that anyone who can open the customer site can send an order for any table. Inside your Wi-Fi this is rarely a problem. On the internet, watch for fake orders.
