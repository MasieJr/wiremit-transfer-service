## Main Focus
I chose to spend most of my time on the backend, particularly input validation, business logic and data integrity.

I wanted to ensure that incoming data was properly validated before reaching the database, and that important business rules were enforced at both the application and database levels.

I prioritised building a reliable API with clear separation of responsibilities, parameterised queries and automated tests. I also implemented a basic frontend and Docker setup to demonstrate how the service could be used and deployed.

## Prerequisites

Install the following before running the project:

-   Git
-   Docker Engine
-   Docker Compose
-   Node.js and npm (for running the frontend locally)

The backend is built and run in Docker. The frontend currently runs
separately through the Vite development server.

## Getting started

### 1. Clone the repository

``` bash
git clone https://github.com/MasieJr/wiremit-transfer-service
cd wiremit-transfer-service
```
### 2. Configure environment variables

Create local variables from the .env.example.

The API container connects to PostgreSQL using the Compose service name
`db` and the container's PostgreSQL port (`5432`). Docker Compose
configures these values for the API. The database port published to the
host is for local access and is separate from the port used for
communication between containers.

### 3. Running tests and building the backend
Run these commands from the repository root.

Install backend dependencies:

``` bash
npm ci
```

Run the automated tests:

``` bash
npm test
```

Build the TypeScript backend:

``` bash
npm run build
```

The GitHub Actions workflow in `.github/workflows/ci.yaml` installs
dependencies, runs the tests, and builds the TypeScript project on
pushes and pull requests.


### 4. Start the backend and database

From the repository root, run:

``` bash
docker compose up --build -d
```

Check the health endpoint:

``` bash
curl http://localhost:3000/health
```

A successful response should indicate that the API is running and the
database is connected.

### 5. Start the frontend

``` bash
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite, normally:

`http://localhost:5173`

``` env
VITE_API_URL=http://localhost:3000
```

## Stopping the application

From the repository root:

``` bash
docker compose down
```

## API endpoints

The API is available at `http://localhost:3000` when running locally.

  ----------------------------------------------------------------------------
  Method                  Endpoint                     Description
  ----------------------- ---------------------------- -----------------------
  `GET`                   `/health`                    Checks API and database
                                                       availability.

  `POST`                  `/transfers`                 Creates a transfer.

  `GET`                   `/transfers/:id`             Retrieves a transfer by
                                                       ID.

  `PATCH`                 `/transfers/:id/cancel`      Cancels a transfer if
                                                       it is pending.

  `GET`                   `/customers/:id/transfers`   Lists a customer's
                                                       transfers.
  ----------------------------------------------------------------------------

  ### What I would do Next with more Time ###
  * authentication 
  * Add remove recipients
  * Improve Testing against Database(Has isssues where testing passed but had an typo on the sql which would have caused database error)
  * Improve Web App, (Would create a dedicated mobile app )

