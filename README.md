# Minimal E-Commerce App (Django + React)

This is a simplified e-commerce application built with a Django REST Framework (DRF) backend and a React.js frontend. It supports user authentication, product management, cart functionality, order placement with mock payments, email confirmations via Celery, and PDF receipt generation. The app is containerized with Docker for easy deployment.

The project is designed as a minimal viable product (MVP) for learning purposes, focusing on core e-commerce features without advanced optimizations.

## Features

### Backend (Django + DRF + PostgreSQL)
- User registration and login using JWT authentication.
- Product listing, details, creation, editing, and deletion (admins or product creators only).
- Category management for products (admins only).
- Cart functionality: add, update, remove items.
- Order placement with mock payment simulation.
- Order history for users.
- Admin management for products, categories, and orders.
- Asynchronous email confirmation using Celery and Redis.
- PDF receipt generation for orders using ReportLab.
- Unit tests for models and views.

### Frontend (React.js)
- Product list and detail pages.
- Cart UI with add/update/remove functionality.
- Checkout flow with mock payment.
- Order confirmation and history views.
- Login and signup forms.
- Basic admin dashboard for product and order management.
- Polished UI using Material-UI.
- API integration via Axios and routing with React Router.

### Additional
- Docker setup for backend, frontend, PostgreSQL, Redis, and Celery.
- Environment variable management with `.env`.
- Bonus: PDF receipt generation.

## Prerequisites
- Python 3.12+
- Node.js 18+
- PostgreSQL (for database)
- Redis (for Celery broker)
- Docker (optional, for containerization)
- Gmail account for email sending (or any SMTP server)

SECRET_KEY=your-secret-key
DEBUG=True
DB_NAME=ecommerce
DB_USER=postgres
DB_PASSWORD=postgres
DB_HOST=localhost  # or 'db' for Docker
DB_PORT=5432
CELERY_BROKER_URL=redis://localhost:6379/0  # or 'redis' for Docker
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_HOST_USER=your-email@gmail.com
EMAIL_HOST_PASSWORD=your-app-password



## Docker Setup
From the project root:
1. Update `.env` files for Docker (e.g., `DB_HOST=db`, `CELERY_BROKER_URL=redis://redis:6379/0`).
2. Build and run:

docker-compose up --build

- Backend: `http://localhost:8000`
- Frontend: `http://localhost:3000`
- PostgreSQL: Port 5432
- Redis: Port 6379
- Celery: Runs in background for emails.

To run migrations in Docker:
`
docker-compose exec backend python manage.py migrate
docker-compose exec backend python manage.py createsuperuser

## Usage
1. **Signup/Login**: Use the frontend forms or API endpoints (`/api/register/`, `/api/login/`).
2. **Products**: Browse products, add to cart.
3. **Cart**: View, update, remove items.
4. **Checkout**: Place order with mock payment; receive email confirmation and download PDF receipt.
5. **Admin**: Log in as admin to manage products/categories/orders.

## Project Structure
```
ecommerce-app/
├── backend/          # Django backend
│   ├── manage.py
│   ├── ecommerce/    # Settings, URLs, Celery
│   ├── products/     # Models, views for products
│   ├── carts/        # Cart logic
│   ├── orders/       # Orders, tasks
│   ├── users/        # Custom user/auth
│   ├── requirements.txt
│   ├── .env
│   └── Dockerfile
├── frontend/         # React frontend
│   ├── src/          # Components, pages
│   ├── package.json
│   └── Dockerfile
├── docker-compose.yml
├── .env.example
├── README.md
└── .gitignore
```

## Technologies Used
- Backend: Django, DRF, PostgreSQL, Celery, Redis, ReportLab, JWT
- Frontend: React.js, Axios, React Router, Material-UI
- Other: Docker, Docker Compose

## Contributing
Fork the repo, create a branch, and submit a pull request. Ensure tests pass.

