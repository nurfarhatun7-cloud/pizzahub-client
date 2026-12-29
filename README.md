# PizzaHub - Pizza Ordering & Delivery Platform

PizzaHub is a role-based pizza ordering platform. Customers discover local pizza shops, browse their menus and place orders. Vendors (restaurants) publish menu items and manage incoming orders. Admins review menu items, manage users and monitor subscription transactions.

- Live site: https://pizzahub-client-ranb.vercel.app
- Client repository: https://github.com/nurfarhatun7-cloud/pizzahub-client
- Server repository: https://github.com/nurfarhatun7-cloud/pizzahub-server
- Live server: https://pizzahub-server-z3nq.vercel.app

## Features

**Public**
- Home page with banner, featured items (Premium vendors first), live category counts, "Why Choose PizzaHub?" and "How PizzaHub Works" sections, and light Framer Motion animations
- Browse Menu with search by name, filter by category and location, price sorting (low to high, high to low), pagination, loading and empty states

**Customer**
- Item details page (gallery, vendor info), order form with delivery date, address and message
- My Orders with order status, cancel for pending orders, dashboard overview stats
- Rules: no ordering your own item, no duplicate active order for the same item and date, only approved items can be ordered

**Vendor**
- Add, edit, delete and switch on/off menu items, with image upload to ImgBB
- Customer orders with accept or reject (pending orders only, once)
- Subscription page: Free (3 active items) or Premium (unlimited, badge, featured placement) through Stripe Checkout
- Cancel or resume the subscription, with expiry handled automatically

**Admin**
- Overview statistics, manage users (search, filter, view details, block and unblock)
- Review menu items (approve, reject, change status, delete)
- Read-only transactions list (payment records cannot be edited)

**Security**
- Better Auth for email and password login, admin accounts can never be created by public sign up
- JWT verification and role-based middleware on every protected API (401 for unauthorized, 403 for forbidden)
- Ownership checks before any update or delete, server-side validation, blocked users cannot use protected features
- Premium is activated only after a verified Stripe webhook event

## Technology stack

- Next.js (App Router), React, Tailwind CSS, Framer Motion
- Better Auth with the MongoDB adapter
- Express.js, MongoDB, JWT, Stripe Checkout with webhooks, ImgBB for images

npm packages (client): `next`, `react`, `react-dom`, `better-auth`, `mongodb`, `jsonwebtoken`, `framer-motion`, `sonner`, `lucide-react`, `tailwindcss`, `@tailwindcss/postcss`

npm packages (server): `express`, `cors`, `dotenv`, `mongodb`, `jsonwebtoken`, `stripe`, `nodemon`

## Installation and running locally

```bash
git clone https://github.com/nurfarhatun7-cloud/pizzahub-client.git
cd pizzahub-client
npm install
```

Create a `.env.local` file in the project root with the variables below, then run:

```bash
npm run dev
```

The site opens at http://localhost:3000. The server project (see its README) must also be running at http://localhost:5000.

## Environment variables (client)

```
MONGODB_URI=
DB_NAME=
BETTER_AUTH_SECRET=
BETTER_AUTH_URL=
JWT_SECRET=
NEXT_PUBLIC_SERVER_URL=
IMGBB_API_KEY=
```

`JWT_SECRET` must be exactly the same value as in the server. Never commit `.env` files.

## How the challenges were built

### Advanced search and sorting

The Browse Menu page calls `GET /api/menu-items` with these query parameters:

| Parameter | Meaning |
| --- | --- |
| `q` | Case-insensitive search in the item name (the text is escaped before use) |
| `category` | Exact category name |
| `location` | Case-insensitive search in the location |
| `sort` | `price_asc`, `price_desc` or `newest` (default) |
| `page`, `limit` | Pagination (limit is capped at 50) |

The server always adds `status: "approved"` to the filter, so pending, rejected and inactive items are never public. The response contains `items`, `total`, `page` and `pages`.

### JWT and role middleware flow

1. The user signs in with Better Auth, which sets a session cookie.
2. The browser calls `GET /api/token` on the Next.js app. It checks the Better Auth session and signs a JWT (valid for one hour) that contains only the user id and email.
3. The client helper `apiFetch` sends the token to Express as `Authorization: Bearer <token>`.
4. The Express middleware `verifyToken` checks the signature and expiry (invalid or expired tokens get 401), loads the user from the database, rejects blocked users (403) and sets `req.user` from the database. The role is never taken from the token or the browser.
5. `requireRole("vendor" | "customer" | "admin")` allows only the listed roles (403 otherwise). Routes also check ownership before updating or deleting data.

### Stripe subscription flow

1. The vendor clicks **Upgrade to Premium**. The server creates a Stripe Checkout session for the vendor taken from the JWT, so nobody can create a session for another vendor.
2. After payment, Stripe sends a signed webhook to `/api/stripe/webhook`. The server verifies the signature, then sets the plan to Premium until the end of the paid period and saves the transaction.
3. The success page only waits and asks the server for the status, and it never activates Premium by itself.
4. Renewals (`invoice.paid`) extend the plan. When a subscription ends (`customer.subscription.deleted`), the vendor returns to Free and extra items are switched off.

Test payment: use the Stripe test card `4242 4242 4242 4242` with any future date, any CVC and any postal code.