# EC2 + Nginx Deployment Outline

This is a planning placeholder for implementation.

## Target topology

- EC2 instance runs Nginx reverse proxy and Node.js API process manager.
- Angular app is built as static assets and served by Nginx.
- NestJS API listens on localhost behind `/api` reverse proxy.
- PostgreSQL runs on AWS RDS with SSL enabled.
- Environment variables are supplied from the EC2 host or a secrets manager, not committed.

## Nginx plan

- Redirect HTTP to HTTPS.
- Serve static frontend from `/var/www/resume-builder-saas`.
- Proxy `/api` to `http://127.0.0.1:3000`.
- Set upload/body limits appropriate for resume assets.
