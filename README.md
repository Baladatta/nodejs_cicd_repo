# Node.js CI/CD Demo

## Project Overview

This repository demonstrates a simple Node.js CI/CD internship project using Express, Docker, and GitHub Actions. The application serves a single route to confirm the pipeline is working correctly.

## Technologies Used

- Node.js 18
- Express.js
- Docker
- GitHub Actions

## CI/CD Pipeline Explanation

The pipeline is configured to run on every push to the `main` branch. It performs the following steps:

1. Checks out the repository.
2. Sets up Node.js 18.
3. Installs dependencies.
4. Runs the test command.
5. Logs in to Docker Hub using repository secrets.
6. Builds and pushes a Docker image.

## Docker Usage

Build the Docker image locally:

```bash
docker build -t nodejs-cicd-demo:latest .
```

Run the container:

```bash
docker run -p 3000:3000 nodejs-cicd-demo:latest
```

Then open `http://localhost:3000` in your web browser.

## GitHub Actions Explanation

The workflow in `.github/workflows/main.yml`:

- triggers on push to `main`
- installs dependencies
- runs `npm test`
- logs in to Docker Hub using `secrets.DOCKER_USERNAME` and `secrets.DOCKER_PASSWORD`
- builds and pushes the Docker image to Docker Hub

## Folder Structure

```
nodejs-cicd-demo/
├── .github/
│   └── workflows/
│       └── main.yml
├── screenshots/
├── app.js
├── Dockerfile
├── .dockerignore
├── package.json
├── package-lock.json
└── README.md
```

## Screenshots

Add screenshots of your application, pipeline, or deployment here.

## Conclusion

This project provides a complete end-to-end CI/CD demo with Node.js, Docker, and GitHub Actions. It is designed for internship-level practice and can be extended with additional tests, linting, or deployment targets.
