# NovaDesk Dashboard Pro

A responsive React + Vite workspace dashboard with account sign-up/sign-in, editable profile, theme preferences, notifications, and order management.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`.

## Included functionality

- Sign up and sign in with an account created in the browser.
- Edit the active profile name and email from Settings.
- Create, search, filter, export, update status, and delete orders.
- Start a new order from the Overview page or the Orders page; the empty state also includes a create-order action.
- Order activity creates in-app notifications.
- Light/dark mode and notification preferences persist in localStorage.
- Light/dark theme tokens apply across the interface, with persistent selection.
- Collapsible desktop sidebar and slide-in mobile/tablet sidebar with backdrop dismissal.
- Animated page transitions and popovers that close when clicking outside or pressing Escape.
- Larger Cairo/system typography and improved spacing for readability.

## Demo limitations

This is a frontend-only portfolio project. Accounts, session, orders, preferences, and notifications are stored in the current browser's `localStorage`. There is no backend, database, real payment processing, email delivery, or cross-device synchronization. Do not use a real password or sensitive personal information in this demo. To make it a production application, connect an API/backend, database, and secure authentication provider.
