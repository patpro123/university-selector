// Single shared-board access control: reads are open, writes require the passphrase.
// The client sends it in the `x-board-key` header; we compare against BOARD_PASSPHRASE.

export function isAuthorized(req) {
  const expected = process.env.BOARD_PASSPHRASE;
  if (!expected) return false; // no passphrase configured => deny all writes
  const provided = req.headers['x-board-key'];
  return typeof provided === 'string' && provided === expected;
}

// Guard a write handler. Returns true if the request may proceed; otherwise it has
// already written a 401 response and the caller should return immediately.
export function requireAuth(req, res) {
  if (isAuthorized(req)) return true;
  res.status(401).json({ error: 'Unauthorized — enter the board passphrase to edit.' });
  return false;
}

// Consistent JSON body parsing across handlers (Vercel usually parses, but be defensive).
export function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string' && req.body.length) {
    try { return JSON.parse(req.body); } catch { return {}; }
  }
  return {};
}
