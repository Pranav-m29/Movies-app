# API Outline

## Auth

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/refresh`
- `POST /api/auth/logout`
- `POST /api/auth/google`
- `GET /api/auth/verify-email?token=...`
- `POST /api/auth/forgot-password`
- `POST /api/auth/reset-password`

## Movies

- `GET /api/movies`
- `GET /api/movies/featured`
- `GET /api/movies/recommendations`
- `GET /api/movies/:slug`

## Reviews and Comments

- `GET /api/reviews/trending`
- `GET /api/reviews/movie/:movieId`
- `POST /api/reviews`
- `POST /api/reviews/:reviewId/like`
- `POST /api/comments`

## User and Watchlist

- `GET /api/users/me`
- `GET /api/watchlist`
- `POST /api/watchlist`
- `PATCH /api/watchlist/:movieId`

## Admin

- `GET /api/admin/analytics`
- `POST /api/admin/movies`
- `PATCH /api/admin/movies/:movieId`
- `DELETE /api/admin/movies/:movieId`
- `DELETE /api/admin/reviews/:reviewId`
