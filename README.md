# Holonet-Target

This is a simple Express server designed to test Holonet's import features.

## Running the Server

To start the server, navigate to this directory and run:

```bash
npm install && npm start
```

The server will start on port 3000 by default.

## Available Endpoints

### Todos API
- **GET /todos**: Retrieve all todos.
- **POST /todos**: Create a new todo.
  - Body: `{ "text": "Task description", "completed": false }`
- **PUT /todos/:id**: Update an existing todo by ID.
- **DELETE /todos/:id**: Delete a todo by ID.

### Utility Endpoints
- **POST /echo**: Echoes back the request headers and body. Useful for testing request payloads.
- **GET /status/:code**: Returns the specified HTTP status code (e.g., `/status/404`, `/status/500`).
- **GET /delay/:ms**: Delays the response by the specified milliseconds (e.g., `/delay/2000` for a 2-second delay).

## Testing

A Postman collection is included in this directory:
- `holonet-test.postman_collection.json`

You can import this collection into Postman (or Holonet) to quickly test the endpoints.
