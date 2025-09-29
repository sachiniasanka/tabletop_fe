# TableTop.lk Frontend (Auth + Reservations + Admin + Analytics)

This frontend integrates with the backend at http://localhost:4000 and supports:
- Signup & Login (stores JWT in localStorage)
- Reservation form (mocked, posts to /api/bookings with auth)
- My Bookings & Favorites (require login; use backend endpoints)
- Admin: add restaurant & view analytics (requires admin JWT)

Important notes:
- Login via /api/auth/login returns user and token. The backend seed user 'admin' with password 'pass123' is included in backend SQL.
- Admin endpoints require token of an admin user (is_admin flag).
- Some backend endpoints (delete favorite, delete restaurant) may not be implemented in backend; the frontend will show errors if those are called.
