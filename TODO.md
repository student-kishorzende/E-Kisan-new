# E-Kisan Backend Fix Plan

## Status: In Progress

### Step 1: [DONE ✅] Edit backend/server.js to fix SyntaxError
- Replace broken mongoose require line
- Replace broken mongoose.connect block

### Step 2: [PENDING] Test server start
- Run `cd backend && npm run dev`
- Verify no SyntaxError and server listens on port 5000

### Step 3: [PENDING] Test health check
- `curl http://localhost:5000` should return {'status': 'E-Kisan API running'}

## Next: Test server with Step 2 (run `cd backend && npm run dev`)

