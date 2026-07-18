# Frontend Integration: Search and Match APIs

Base URL:
- http://localhost:5000/api/users

Auth header:
- Authorization: Bearer <token>

## 1) Search Users

Endpoint:
- GET /search

Query params (all optional):
- q: text search in name, bio, location
- location: location filter (case-insensitive)
- gender: gender filter (exact, case-insensitive)
- minAge: minimum age
- maxAge: maximum age
- interests: comma-separated interests (example: music,travel)
- page: page number (default 1)
- limit: page size (default 20, max 50)

Example request:
- GET /api/users/search?q=anna&location=delhi&minAge=21&maxAge=30&page=1&limit=10

Response:
- Default: [ ...users ]
- With includeMeta=true: {
  "users": [ ... ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 42,
    "totalPages": 5
  }
}

## 2) Match Suggestions

Endpoint:
- GET /match-suggestions

Query params:
- limit (optional, default 20, max 50)

Response:
- {
  "suggestions": [
    {
      "user": { ... },
      "score": 6,
      "sharedInterests": ["music", "travel"]
    }
  ],
  "count": 1
}

## 3) Like User (and auto-match)

Endpoint:
- POST /like

Body:
- {
  "likedUserId": "<targetUserId>"
}

Response:
- { "message": "User Liked", "isMatch": false }
- OR { "message": "It's a Match!", "isMatch": true, "matchedUserId": "..." }

## 4) Get Matches (current logged-in user)

Endpoint:
- GET /matches

Response:
- [ ...matched users... ]

## 5) Unlike User

Endpoint:
- DELETE /like/:likedUserId

Response:
- { "message": "Like Removed" }

## 6) Unmatch User

Endpoint:
- DELETE /match/:matchedUserId

Response:
- { "message": "Unmatched Successfully" }

## 7) Match Status

Endpoint:
- GET /match-status/:otherUserId

Response:
- {
  "isMatch": true,
  "iLiked": true,
  "likedMe": true
}

## 8) Received Likes

Endpoint:
- GET /likes/received

Response:
- [ ...users who liked current user but are not matched yet... ]

## 9) Sent Likes

Endpoint:
- GET /likes/sent

Response:
- [ ...users current user liked... ]

## 10) Match Dashboard (single call)

Endpoint:
- GET /match-dashboard

Response:
- {
  "matches": [ ...matched users... ],
  "receivedLikes": [ ...users who liked current user... ],
  "sentLikes": [ ...users current user liked... ],
  "counts": {
    "matches": 3,
    "receivedLikes": 2,
    "sentLikes": 5
  }
}

## Axios Example

```js
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api/users"
});

export const setAuthToken = (token) => {
  api.defaults.headers.common.Authorization = `Bearer ${token}`;
};

export const searchUsers = async (params) => {
  const { data } = await api.get("/search", { params });
  return data;
};

export const unlikeUser = async (likedUserId) => {
  const { data } = await api.delete(`/like/${likedUserId}`);
  return data;
};

export const unmatchUser = async (matchedUserId) => {
  const { data } = await api.delete(`/match/${matchedUserId}`);
  return data;
};

export const getMatchStatus = async (otherUserId) => {
  const { data } = await api.get(`/match-status/${otherUserId}`);
  return data;
};

export const getReceivedLikes = async () => {
  const { data } = await api.get("/likes/received");
  return data;
};

export const getSentLikes = async () => {
  const { data } = await api.get("/likes/sent");
  return data;
};

export const getMatchDashboard = async () => {
  const { data } = await api.get("/match-dashboard");
  return data;
};

export const getMatchSuggestions = async (limit = 20) => {
  const { data } = await api.get("/match-suggestions", { params: { limit } });
  return data;
};

export const likeUser = async (likedUserId) => {
  const { data } = await api.post("/like", { likedUserId });
  return data;
};

export const getMyMatches = async () => {
  const { data } = await api.get("/matches");
  return data;
};
```
