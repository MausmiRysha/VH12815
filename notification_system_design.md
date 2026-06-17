# Stage 1 - Notification System Design

## Overview

The notification platform provides real-time updates for students regarding:

- Placements
- Events
- Results

All users are assumed to be pre-authorized.

## Base URL

---

/api/v1

````



## 1. Get Notifications

### Endpoint

```http
GET /api/v1/notifications
````

### Request Headers

```json
{
  "Content-Type": "application/json"
}
```

### Response

```json
{
  "notifications": [
    {
      "id": 1,
      "title": "Placement Drive",
      "message": "TCS drive scheduled",
      "type": "placement",
      "isRead": false,
      "createdAt": "2026-06-17T10:00:00Z"
    }
  ]
}
```

---

## 2. Create Notification

### Endpoint

```http
POST /api/v1/notifications
```

### Request

```json
{
  "title": "Placement Drive",
  "message": "TCS drive scheduled",
  "type": "placement"
}
```

### Response

```json
{
  "success": true,
  "id": 1
}
```

## 3. Mark Notification as Read

### Endpoint

```http
PUT /api/v1/notifications/{id}/read
```

### Response

```json
{
  "success": true,
  "message": "Notification marked as read"
}
```

---

## 4. Delete Notification

### Endpoint

```http
DELETE /api/v1/notifications/{id}
```

### Response

```json
{
  "success": true,
  "message": "Notification deleted"
}
```

---

## Notification Schema

```json
{
  "id": 1,
  "title": "Placement Drive",
  "message": "TCS drive scheduled",
  "type": "placement",
  "isRead": false,
  "createdAt": "2026-06-17T10:00:00Z"
}
```

---

## Real-Time Notification Mechanism

The system uses WebSocket technology for real-time updates.

### Flow

1. User logs in.
2. Client establishes WebSocket connection.
3. Server pushes notifications instantly.
4. UI updates without page refresh.

### Event Example

```json
{
  "event": "NEW_NOTIFICATION",
  "data": {
    "id": 10,
    "title": "Results Published"
  }
}
```

## Logging Middleware Usage

All notification operations will invoke the Logging Middleware:

GET Notifications
CREATE Notification
MARK AS READ
DELETE Notification

Example:

```json
{
  "stack": "backend",
  "level": "info",
  "package": "notification-service",
  "message": "Notification created successfully"
}
```
git
