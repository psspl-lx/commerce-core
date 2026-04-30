# Ajio Clone MVP – Complete Technical Project Document (React + Node.js + PostgreSQL)

## 1. Project Overview

### Project Title
Ajio Clone MVP – AI Vibe Coding Practical Evaluation

### Objective
Build a functional e-commerce web portal that demonstrates full-stack development capability using:

- Frontend: React
- Backend: Node.js (Express)
- Database: PostgreSQL
- Version Control: Git
- API Integration
- Production-grade architecture and documentation

### Scope
This project is designed as a Minimum Viable Product (MVP) that replicates the core functionality of an e-commerce platform similar to Ajio.

The focus is on:

- System architecture
- Clean code
- API design
- Database integration
- Git workflow
- Testing and documentation

Not on:

- Complex UI
- Advanced scaling
- Payment gateway integration
- Production infrastructure

---

## 2. Technology Stack

### Frontend

React
React Router
Axios
Bootstrap or Tailwind

### Backend

Node.js
Express.js
JWT Authentication
bcrypt
CORS
dotenv

### Database

PostgreSQL
pg (Node driver)

### Development Tools

Git
Postman
VS Code
Claude Code

---

## 3. High-Level Architecture

Client (Browser)

→ React Frontend

→ REST API

→ Node.js Express Server

→ PostgreSQL Database

---

## 4. System Architecture Diagram (Logical)

Frontend Layer

- Login UI
- Product Listing
- Product Details
- Cart
- Checkout

Backend Layer

- Authentication Service
- Product Service
- Cart Service
- Order Service

Database Layer

- Users Table
- Products Table
- Cart Table
- Orders Table

---

## 5. Project Folder Structure

### Root Structure

project-root

frontend
backend
database
docs
README.md
.env
.gitignore

---

## 6. Frontend Folder Structure (React)

frontend

public

index.html
favicon.ico

src

components

Navbar.jsx
ProductCard.jsx
CartItem.jsx

pages

Login.jsx
Register.jsx
ProductList.jsx
ProductDetails.jsx
Cart.jsx
Checkout.jsx

services

api.js

context

AuthContext.js
CartContext.js

utils

constants.js
validators.js

App.js
index.js

---

## 7. Backend Folder Structure (Node.js)

backend

config

db.js

controllers

authController.js
productController.js
cartController.js
orderController.js

middleware

authMiddleware.js
errorMiddleware.js

models

userModel.js
productModel.js
cartModel.js
orderModel.js

routes

authRoutes.js
productRoutes.js
cartRoutes.js
orderRoutes.js

services

authService.js
productService.js

utils

logger.js
responseHandler.js

app.js
server.js

---

## 8. Database Design (PostgreSQL)

### users

id (Primary Key)
name
email
password_hash
created_at

### products

id
name
description
price
image_url
stock
created_at

### cart

id
user_id
product_id
quantity

### orders

id
user_id
total_amount
created_at

### order_items

id
order_id
product_id
quantity
price

---

## 9. API Design

Authentication

POST /api/auth/register
POST /api/auth/login

Products

GET /api/products
GET /api/products/:id

Cart

POST /api/cart/add
GET /api/cart
DELETE /api/cart/:id

Orders

POST /api/orders
GET /api/orders

---

## 10. Frontend Responsibilities

Render UI

Handle user input

Call APIs

Manage state

Display errors

---

## 11. Backend Responsibilities

Authentication

Business logic

Database access

API validation

Security

---

## 12. Authentication Flow

User enters credentials

Frontend sends request

Backend validates credentials

JWT token generated

Token returned to frontend

Frontend stores token

---

## 13. Environment Variables

PORT

DB_HOST

DB_PORT

DB_USER

DB_PASSWORD

DB_NAME

JWT_SECRET

---

## 14. Git Workflow

Branch Strategy

main

develop

feature branches

---

## Commit Naming Convention

feat: add login API
fix: resolve cart bug
chore: update dependencies

---

## 15. Coding Standards

### Frontend

Use functional components

Use hooks

Avoid inline logic

Use reusable components

Keep components small

---

### Backend

Use async/await

Separate controller and service logic

Validate inputs

Handle errors properly

---

## 16. Security Best Practices

Use bcrypt for passwords

Use JWT authentication

Validate all inputs

Use HTTPS

Never store plaintext passwords

---

## 17. Performance Best Practices

Use pagination

Avoid unnecessary API calls

Use indexes in database

Optimize queries

---

## 18. Error Handling Strategy

Frontend

Display user-friendly messages

Backend

Return proper HTTP status codes

---

## 19. Logging Strategy

Log errors

Log API requests

Log database failures

---

## 20. Testing Strategy

### Manual Testing

Register user

Login user

View products

Add to cart

Checkout

---

### API Testing

Use Postman

Verify status codes

Verify response data

---

## 21. Deployment Readiness Checklist

Application starts successfully

Database connects

APIs respond

Frontend loads

Environment variables configured

---

## 22. Documentation Requirements

README.md

Architecture description

Setup instructions

API documentation

Testing instructions

---

## 23. Common Mistakes to Avoid

Do not hardcode secrets

Do not mix frontend and backend logic

Do not ignore error handling

Do not commit node_modules

Do not skip documentation

---

## 24. Critical Things to Keep in Mind

Keep code modular

Keep commits small

Keep naming consistent

Keep API responses consistent

Keep logs readable

---

## 25. Frontend Do and Don't

Do

Use reusable components

Use loading indicators

Handle API errors

Don't

Block UI

Duplicate code

Hardcode API URLs

---

## 26. Backend Do and Don't

Do

Use middleware

Validate input

Use environment variables

Don't

Expose database credentials

Write business logic in routes

Ignore error handling

---

## 27. Sample API Response Format

success response

status: success
message: data fetched

error response

status: error
message: invalid credentials

---

## 28. Minimum Features Required to Pass Evaluation

User registration

User login

Product listing

Product details

Add to cart

Checkout

Database integration

API integration

Git commits

Documentation

---

## 29. Evaluation Readiness Checklist

Working UI

Working APIs

Database connected

Git history clean

README complete

Testing completed

---

## 30. Future Enhancements (Optional)

Payment gateway

Admin panel

Product search

Order history

Email notifications

---

## 31. Detailed ER Diagram (Entity Relationship Diagram)

Users (1) -------- (Many) Orders

Users (1) -------- (Many) Cart

Products (1) ----- (Many) Cart

Orders (1) ------- (Many) Order_Items

Products (1) ----- (Many) Order_Items

Entity Definitions

Users
- id (Primary Key)
- name
- email (Unique)
- password_hash
- created_at

Products
- id (Primary Key)
- name
- description
- price
- stock
- image_url
- created_at

Cart
- id (Primary Key)
- user_id (Foreign Key → users.id)
- product_id (Foreign Key → products.id)
- quantity

Orders
- id (Primary Key)
- user_id (Foreign Key → users.id)
- total_amount
- created_at

Order_Items
- id (Primary Key)
- order_id (Foreign Key → orders.id)
- product_id (Foreign Key → products.id)
- quantity
- price

---

## 32. Full API Request and Response Examples

### Register User

Endpoint

POST /api/auth/register

Request Body

{
  "name": "Alex",
  "email": "alex@example.com",
  "password": "Password123"
}

Success Response

Status Code: 201

{
  "status": "success",
  "message": "User registered successfully"
}

Error Response

Status Code: 400

{
  "status": "error",
  "message": "Email already exists"
}

---

### Login User

Endpoint

POST /api/auth/login

Request Body

{
  "email": "alex@example.com",
  "password": "Password123"
}

Success Response

Status Code: 200

{
  "status": "success",
  "token": "JWT_TOKEN",
  "user": {
    "id": 1,
    "name": "Alex",
    "email": "alex@example.com"
  }
}

Error Response

Status Code: 401

{
  "status": "error",
  "message": "Invalid credentials"
}

---

### Get Products

Endpoint

GET /api/products

Success Response

Status Code: 200

{
  "status": "success",
  "data": [
    {
      "id": 1,
      "name": "T-Shirt",
      "price": 999,
      "image_url": "image.jpg"
    }
  ]
}

---

### Add to Cart

Endpoint

POST /api/cart/add

Headers

Authorization: Bearer JWT_TOKEN

Request Body

{
  "product_id": 1,
  "quantity": 2
}

Success Response

Status Code: 200

{
  "status": "success",
  "message": "Product added to cart"
}

---

### Checkout

Endpoint

POST /api/orders

Headers

Authorization: Bearer JWT_TOKEN

Success Response

Status Code: 201

{
  "status": "success",
  "message": "Order created successfully"
}

---

## 33. SQL Scripts for PostgreSQL Tables

### Create Users Table

CREATE TABLE users (

id SERIAL PRIMARY KEY,

name VARCHAR(100) NOT NULL,

email VARCHAR(150) UNIQUE NOT NULL,

password_hash TEXT NOT NULL,

created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);

---

### Create Products Table

CREATE TABLE products (

id SERIAL PRIMARY KEY,

name VARCHAR(200) NOT NULL,

description TEXT,

price NUMERIC(10,2) NOT NULL,

stock INTEGER DEFAULT 0,

image_url TEXT,

created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);

---

### Create Cart Table

CREATE TABLE cart (

id SERIAL PRIMARY KEY,

user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,

product_id INTEGER REFERENCES products(id),

quantity INTEGER NOT NULL

);

---

### Create Orders Table

CREATE TABLE orders (

id SERIAL PRIMARY KEY,

user_id INTEGER REFERENCES users(id),

total_amount NUMERIC(10,2) NOT NULL,

created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);

---

### Create Order Items Table

CREATE TABLE order_items (

id SERIAL PRIMARY KEY,

order_id INTEGER REFERENCES orders(id) ON DELETE CASCADE,

product_id INTEGER REFERENCES products(id),

quantity INTEGER NOT NULL,

price NUMERIC(10,2) NOT NULL

);

---

## 34. JWT Authentication Flow Diagram (Step-by-Step)

Step 1

User enters email and password in Login page

Step 2

Frontend sends POST request to:

/api/auth/login

Step 3

Backend validates credentials using bcrypt

Step 4

If valid, backend generates JWT token

Example Payload

{

user_id: 1,

email: "alex@example.com",

role: "user"

}

Step 5

JWT token returned to frontend

Step 6

Frontend stores token in localStorage

Step 7

Frontend sends token in every protected request

Header Format

Authorization: Bearer JWT_TOKEN

Step 8

Backend middleware verifies token

Step 9

If token valid

Request proceeds

Step 10

If token invalid

Return 401 Unauthorized

---

Security Notes

JWT expiry should be set

Example

1 day

Never store password in token

Always hash passwords using bcrypt

Always validate token in middleware

---

## 35. Search Module Specification

### Objective

Enable users to search products by keyword such as product name, brand, or category.

### Frontend Components

SearchBar.jsx

### Backend Endpoint

GET /api/products?search=keyword

### Query Logic

Search should support:

- Product name
- Brand
- Category
- Description

Search must be case-insensitive.

Use PostgreSQL ILIKE operator.

### Performance Requirement

Create index on:

products.name

products.brand

products.category_id

---

## 36. Filter Module Specification

### Objective

Allow users to filter products based on various attributes.

### Supported Filters

Category

Price Range

Brand

Rating

Availability (In Stock)

### Backend Endpoint

GET /api/products

Supported Query Parameters:

category_id

min_price

max_price

brand

rating

in_stock

### Example Request

GET /api/products?category_id=1&min_price=500&max_price=2000

---

## 37. Pricing Model Specification (Actual Price and Offer Price)

### Objective

Support discount pricing model used in e-commerce platforms.

### Fields

actual_price

offer_price

discount_percentage

### Calculation Rule

discount_percentage = ((actual_price - offer_price) / actual_price) * 100

### Validation Rules

actual_price must be greater than zero

offer_price must be less than or equal to actual_price

---

## 38. Rating System Specification

### Objective

Display average rating and number of ratings for products.

### Fields

rating

rating_count

### Data Type

rating NUMERIC(2,1)

rating_count INTEGER

### Range

rating must be between 0 and 5

---

## 39. Category (Shop by) Module Specification

### Objective

Allow users to browse products by category.

### Table

categories

### Fields

id

name

description

created_at

### Relationship

One category can have many products.

categories (1) → products (many)

### API Endpoint

GET /api/categories

---

## 40. Banner / Ads Module Specification

### Objective

Display promotional banners on the homepage.

### Table

banners

### Fields

id

title

image_url

redirect_url

is_active

display_order

created_at

### API Endpoint

GET /api/banners

---

## 41. Updated Products Table (Final Production Version)

CREATE TABLE products (

id SERIAL PRIMARY KEY,

name VARCHAR(200) NOT NULL,

description TEXT,

category_id INTEGER REFERENCES categories(id),

brand VARCHAR(100),

actual_price NUMERIC(10,2) NOT NULL,

offer_price NUMERIC(10,2) NOT NULL,

discount_percentage INTEGER,

rating NUMERIC(2,1) DEFAULT 0,

rating_count INTEGER DEFAULT 0,

stock INTEGER DEFAULT 0,

image_url TEXT,

created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);

---

## 42. Indexing Strategy for Performance

Create indexes to optimize search and filtering performance.

CREATE INDEX idx_products_name ON products(name);

CREATE INDEX idx_products_category ON products(category_id);

CREATE INDEX idx_products_brand ON products(brand);

CREATE INDEX idx_products_price ON products(offer_price);

---

## 43. API Endpoints Summary (Updated)

Authentication

POST /api/auth/register

POST /api/auth/login

Products

GET /api/products

GET /api/products/:id

Cart

POST /api/cart/add

GET /api/cart

DELETE /api/cart/:id

Orders

POST /api/orders

GET /api/orders

Categories

GET /api/categories

Banners

GET /api/banners

Health

GET /api/health

---

## END OF DOCUMENT

