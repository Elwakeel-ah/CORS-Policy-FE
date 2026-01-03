# CORS Policy Explained

An interactive frontend application demonstrating Cross-Origin Resource Sharing (CORS) concepts with live examples.

## Overview

This project provides hands-on examples of different CORS scenarios, helping developers understand how browsers enforce cross-origin security and how servers should configure CORS headers.

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Edge, Safari)
- A local web server to serve the frontend
- The backend API running on `http://localhost:5264`

### Running the Frontend

You can serve the frontend using any static file server:

**Using VS Code:**

- Install the "Live Server" extension
- Right-click on `index.html` and select "Open with Live Server"

Then open `http://localhost:8080` in your browser.

### Backend Requirements

The frontend expects a .NET backend API running on `http://localhost:5264` with the following endpoints:

| Endpoint                          | Method | CORS Policy      |
| --------------------------------- | ------ | ---------------- |
| `/simple-get`                     | GET    | Basic CORS       |
| `/preflighted-post-no-cors`       | POST   | None             |
| `/preflighted-post-with-cors`     | POST   | Allow POST       |
| `/credentialed-post-with-no-cors` | POST   | None             |
| `/credentialed-post-with-cors`    | POST   | AllowCredentials |
| `/preflighted-cached`             | POST   | With Max-Age     |

## Demo Scenarios

### 1. Simple GET Request

Demonstrates a basic GET request. Simple requests don't require preflight if they meet certain criteria (GET/HEAD/POST with simple headers).

### 2. Post Preflighted No-CORS Request

Shows what happens when a POST request with `Content-Type: application/json` is sent to an endpoint without CORS configured. The browser sends an OPTIONS preflight that fails.

### 3. Post Preflighted With-CORS Request

Demonstrates a successful preflighted request where the server properly responds to the OPTIONS preflight with required CORS headers.

### 4. Credentialed Post No-CORS Request

Shows a credentialed request (`credentials: "include"`) failing because the server doesn't have `Access-Control-Allow-Credentials: true` and a specific origin set.

### 5. Credentialed Post With-CORS Request

Demonstrates a successful credentialed request with proper CORS configuration including `Access-Control-Allow-Credentials: true`.

### 6. Preflighted Cached

Shows how `Access-Control-Max-Age` header caches preflight responses, reducing OPTIONS requests for subsequent calls.

## Key CORS Headers

| Header                             | Description                                     |
| ---------------------------------- | ----------------------------------------------- |
| `Access-Control-Allow-Origin`      | Specifies which origins can access the resource |
| `Access-Control-Allow-Methods`     | Specifies allowed HTTP methods                  |
| `Access-Control-Allow-Headers`     | Specifies allowed request headers               |
| `Access-Control-Allow-Credentials` | Allows credentials (cookies, auth headers)      |
| `Access-Control-Max-Age`           | Caches preflight response for specified seconds |

## Project Structure

```
CORS-FE/
├── index.html    # Main HTML file
├── style.css     # Styles
├── main.js       # JavaScript with fetch requests
└── README.md     # This file
```

## Author

Created by [Ahmed Hassan Elwakeel](https://www.linkedin.com/in/ahmed-hassan-elwakeel)
