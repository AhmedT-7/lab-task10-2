# CSE343 Lab 10 · Books API

[Railway health endpoint](https://lab-task10-production.up.railway.app/api/health) · [Books on Railway](https://lab-task10-production.up.railway.app/books) · [GitHub Actions](https://github.com/AhmedT-7/lab-task10-2/actions/workflows/ci.yml)

This submission contains the Express backend and MongoDB configuration. The links above use the existing Lab 10 Railway deployment.

## Run with Docker Compose

```sh
docker compose up --build
```

Open [the health endpoint](http://localhost:5000/api/health) to see `{"status":"ok"}`. View the collection at [GET /books](http://localhost:5000/books). MongoDB starts automatically and stores data in a named volume.

## Run the backend image separately

After stopping the full stack, use PowerShell and Docker Desktop.

```powershell
docker compose up -d --wait mongo
Copy-Item .env.example .env
docker build -t lab10-api .
docker run --rm --env-file .env -p 5000:5000 lab10-api
```

## Tests and deployment

Run `npm install` and `npm test` with Node.js 22. Jest and Supertest import the Express app directly. The CI workflow also builds the image and tests the database using Docker Compose.

For a separate Railway deployment, select this repository and add MongoDB. Set `MONGO_URI=${{MongoDB.MONGO_URL}}`, use Railway's `PORT`, generate a public domain and enable **Wait for CI** on main.

The demonstration changes the expected status for GET /api/health from 200 to 201, then restores 200. The submission requires the Railway URL and screenshots of one failed and one successful Actions run.
