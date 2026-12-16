# Node.js DevOps Project

## Project Overview

A simple Node.js HTTP application developed to demonstrate practical DevOps engineering concepts, including automated testing, Continuous Integration (CI), and Docker containerisation.

## Technologies Used

- Node.js
- Git and GitHub
- GitHub Actions
- Docker
- npm

## Application Features

The application provides a calculation endpoint that accepts a price and quantity and returns the calculated total.

**Example request:**

`GET /calculate?price=100&quantity=3`

**Expected response:**

```json
{
  "total": 300
}
```

## Project Structure

```text
nodejs-devops-project/
├── .github/
│   └── workflows/
│       └── ci.yml
├── src/
│   └── app.js
├── tests/
│   └── app.test.js
├── Dockerfile
├── package.json
├── package-lock.json
└── README.md
```

## Running Locally

Install dependencies:

```bash
npm ci
```

Start the application:

```bash
npm start
```

Test the application:

```bash
npm test
```

## Running with Docker

Build the image:

```bash
docker build -t nodejs-app .
```

Run the container:

```bash
docker run -d -p 3000:3000 --name nodejs-app nodejs-app
```

Test the endpoint:

```bash
curl "http://localhost:3000/calculate?price=100&quantity=3"
```

## CI/CD Pipeline

GitHub Actions automates the following:

1. Source code checkout.
2. Dependency installation.
3. Automated application testing.
4. Docker image building.
5. Container startup and verification.
6. Container cleanup.

The pipeline is triggered by pushes to the main branch and pull requests targeting main.

## Future Improvements

- Publish Docker images to Azure Container Registry.
- Implement secure GitHub Actions authentication using OIDC.
- Deploy the application to Azure.
- Introduce automated deployment and release controls.

