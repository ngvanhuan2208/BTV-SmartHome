# Phase 1 - System Design

## High-level Architecture
- Frontend: React + Vite + Tailwind + Zustand + Router + PWA
- Backend: Express + REST + GraphQL + Socket.IO
- DB: MongoDB Atlas (5 collections)
- Cache: Redis
- Queue: BullMQ
- Storage: AWS S3 for avatar/product images
- Reverse Proxy: Nginx
- Monitoring: Sentry

## Architecture Diagram (Text)
Client (Web/PWA) -> Nginx -> Frontend (S3 static) and Backend (EC2)
Backend -> MongoDB Atlas
Backend -> Redis (cache + queue)
Backend -> Payment gateways (VNPay/MoMo)
Backend -> Email (Nodemailer SMTP)
Backend -> Sentry

## DB Schema (Max 5 collections)
1. Users: account, role, profile, avatar
2. Products: catalog, stock, category, pricing
3. Orders: line items, payment, status, transaction states
4. Carts: user cart items
5. Logs: notifications, audit events, chat logs
