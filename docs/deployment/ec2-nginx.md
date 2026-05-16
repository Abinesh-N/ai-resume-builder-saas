# EC2 + Nginx Deployment Guide

This guide deploys the Angular static build, NestJS API, and AWS RDS PostgreSQL target without committing secrets.

## Target topology

- AWS RDS PostgreSQL stores `users`, `resumes`, `templates`, and `payments` tables.
- One EC2 instance runs Nginx and the NestJS API process.
- Angular assets are served from `/var/www/resume-builder-saas`.
- Nginx proxies `/api/*` to `http://127.0.0.1:3000/*`.
- TLS is terminated by Nginx with Certbot or an AWS-managed certificate behind a load balancer.

## Build artifacts

```bash
npm ci
npm run build --workspace packages/shared
npm run build --workspace packages/templates
npm run build --workspace apps/api
npm run build --workspace apps/web
```

Upload/copy:

- `dist/apps/web/browser/` to `/var/www/resume-builder-saas`.
- `apps/api/dist/`, `apps/api/package.json`, root `package-lock.json`, and production `node_modules` to `/opt/resume-builder-api` or build on the EC2 host with `npm ci --omit=dev`.

## RDS setup

1. Create a PostgreSQL 16 RDS instance in private subnets.
2. Allow inbound PostgreSQL only from the EC2 security group.
3. Enable SSL for production and set `DB_SSL=true`.
4. Apply `apps/api/database/schema.sql` using a migration runner or `psql` from a trusted host.
5. Seed templates from `packages/templates` in a follow-up production migration.

## API environment

Create `/etc/resume-builder-api.env` owned by root and readable by the process manager only:

```dotenv
NODE_ENV=production
PORT=3000
APP_URL=https://resume.example.com
API_URL=https://resume.example.com/api
CORS_ORIGINS=https://resume.example.com
DATABASE_URL=postgresql://USER:PASSWORD@RDS-ENDPOINT:5432/resume_builder
DB_SSL=true
JWT_ACCESS_SECRET=replace-with-secret-manager-value
JWT_REFRESH_SECRET=replace-with-secret-manager-value
RAZORPAY_KEY_ID=replace_with_razorpay_key_id
RAZORPAY_KEY_SECRET=secret-manager-value
RAZORPAY_WEBHOOK_SECRET=secret-manager-value
PDF_PRICE_INR=10
AI_PROVIDER=mock
AI_API_KEY=
```

Do not paste real secrets into the repository or README.

## systemd service

`/etc/systemd/system/resume-builder-api.service`:

```ini
[Unit]
Description=Resume Builder NestJS API
After=network.target

[Service]
WorkingDirectory=/opt/resume-builder-api
EnvironmentFile=/etc/resume-builder-api.env
ExecStart=/usr/bin/node dist/main.js
Restart=always
RestartSec=5
User=resumeapi
Group=resumeapi

[Install]
WantedBy=multi-user.target
```

Enable it:

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now resume-builder-api
sudo systemctl status resume-builder-api
```

## Nginx server block

```nginx
server {
    listen 80;
    server_name resume.example.com;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl http2;
    server_name resume.example.com;

    root /var/www/resume-builder-saas;
    index index.html;
    client_max_body_size 10m;

    location /api/ {
        proxy_pass http://127.0.0.1:3000/;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

Validate and reload:

```bash
sudo nginx -t
sudo systemctl reload nginx
```

## Smoke checks

- `curl https://resume.example.com/` returns Angular HTML.
- `curl https://resume.example.com/api/templates` returns template JSON.
- Razorpay webhook points to the production API and uses backend signature verification.
- PDF export runs on an EC2 instance with Chromium/Puppeteer dependencies installed.
