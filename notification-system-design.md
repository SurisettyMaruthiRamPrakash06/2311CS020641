# Notification System Design

## Overview
The application fetches notifications from the protected Notifications API.

## Priority
Notifications are prioritized as:
1. Placement
2. Result
3. Event

Within the same priority level, notifications are sorted by timestamp in descending order.

## Filtering
Users can filter notifications using a dropdown menu.

## Logging
Logging middleware is used to log successful API calls and errors.

## Technologies Used
- React
- JavaScript
- Material UI
- Fetch API