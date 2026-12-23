# IT Student Portfolio

A React frontend with a small Python standard-library API. The API provides Menchie's profile, skills, projects, and contact information.

## Development

1. Install frontend dependencies:

   ```powershell
   npm.cmd install
   ```

2. Start the Python API in one terminal:

   ```powershell
   python server.py
   ```

3. Start the Vite development server in another terminal:

   ```powershell
   npm.cmd run dev
   ```

4. Open the local URL printed by Vite (usually `http://localhost:5173`).

Vite proxies `/api` requests to the Python server at `http://127.0.0.1:8000`.

## Production

Build the React app and serve it with Python:

```powershell
npm.cmd run build
python server.py
```

Open `http://127.0.0.1:8000`. Portfolio data is available at `/api/portfolio`.
