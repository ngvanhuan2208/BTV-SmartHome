# Phase 6 - AWS Deployment

## Target Topology
- EC2: backend + nginx + redis worker
- S3 + CloudFront: frontend static hosting
- MongoDB Atlas: managed database

## Steps
1. Build and push Docker images to GHCR.
2. EC2 install Docker + docker compose.
3. Pull latest images on main merge.
4. Configure Nginx reverse proxy and SSL (Let's Encrypt).
5. Set environment vars in EC2 secrets.
6. Configure Sentry DSN for FE/BE.
