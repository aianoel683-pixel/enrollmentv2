# Firebase Real-time Chat System

This document provides information about the Firebase real-time chat system implemented in the EnrollMaster application.

## Features

- **Real-time Messaging**: Teachers and students can send/receive messages instantly
- **User Presence Detection**: Detect when a user is online or offline using Firebase Realtime Database
- **Status Indicator**: Green dot for online users, yellow dot for offline users
- **Read Receipts**: Shows message status (Sent / Seen)
- **User List Panel**: Displays all users with their online/offline status updated in real-time
- **Message Storage**: All chat history is saved in Firebase under a /chats node with timestamps
- **Authentication**: Uses Firebase Authentication for unique user identification

## How to Use

1. Navigate to `/firebase-chat` in the application
2. Login with your credentials
3. Select a user from the list to start chatting
4. Type your message and press Enter or click the Send button

## Technical Implementation

### Firebase Realtime Database Structure

```json
{
  "users": {
    "userId1": {
      "fullName": "John Doe",
      "email": "john@example.com",
      "role": "teacher",
      "status": "online",
      "lastSeen": 1623456789000
    },
    "userId2": {
      "fullName": "Jane Smith",
      "email": "jane@example.com",
      "role": "student",
      "status": "offline",
      "lastSeen": 1623456789000
    }
  },
  "chats": {
    "messageId1": {
      "senderId": "userId1",
      "senderName": "John Doe",
      "receiverId": "userId2",
      "message": "Hello, how are you?",
      "timestamp": 1623456789000,
      "status": "seen"
    },
    "messageId2": {
      "senderId": "userId2",
      "senderName": "Jane Smith",
      "receiverId": "userId1",
      "message": "I'm good, thanks!",
      "timestamp": 1623456790000,
      "status": "delivered"
    }
  }
}
```

### Presence System

The presence system uses Firebase's `.info/connected` special location to detect when a user connects or disconnects:

```javascript
// When a user connects
const userStatusRef = ref(database, `users/${userId}/status`);
const userLastSeenRef = ref(database, `users/${userId}/lastSeen`);
const connectedRef = ref(database, '.info/connected');

onValue(connectedRef, (snapshot) => {
  if (snapshot.val() === true) {
    // User is connected
    set(userStatusRef, 'online');
    
    // When user disconnects
    onDisconnect(userStatusRef).set('offline');
    onDisconnect(userLastSeenRef).set(serverTimestamp());
  }
});
```

### Database Security Rules

The Firebase Realtime Database security rules ensure that:

1. Only authenticated users can read/write data
2. Users can only update their own status
3. Message senders must be authenticated and match the senderId

```json
{
  "rules": {
    "users": {
      "$uid": {
        ".write": "auth != null && auth.uid === $uid",
        "status": {
          ".write": "auth != null"
        },
        "lastSeen": {
          ".write": "auth != null"
        }
      }
    },
    "chats": {
      "$messageId": {
        ".validate": "newData.hasChildren(['senderId', 'message', 'timestamp'])",
        "senderId": {
          ".validate": "newData.val() === auth.uid"
        }
      }
    }
  }
}
```

## Components

- `firebase-chat.tsx`: Main chat interface component
- `firebase-chat.ts`: Firebase service for chat functionality
- `user-list-panel.tsx`: Component to display the list of users
- `chat-message.tsx`: Component to display individual chat messages
- `online-users-modal.tsx`: Modal to display online users

## Future Enhancements

- Group chat functionality
- File and image sharing
- Message reactions
- Typing indicators
- Message search functionality