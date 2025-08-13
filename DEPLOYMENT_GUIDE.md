# EnrollMaster Deployment Guide

## Firebase Deployment Setup

This guide explains how to deploy the EnrollMaster application to Firebase, including both the frontend and backend API.

### Prerequisites

- Firebase CLI installed (`npm install -g firebase-tools`)
- Firebase project created in the Firebase Console
- Logged in to Firebase CLI (`firebase login`)

### Deployment Steps

1. **Build and Deploy**

   Run the deployment script which will:
   - Build the frontend application
   - Install Functions dependencies
   - Deploy both hosting and functions to Firebase

   ```bash
   npm run deploy
   ```

2. **Verify Deployment**

   After deployment completes, verify that:
   - The frontend is accessible at your Firebase Hosting URL (e.g., https://agcararao.web.app)
   - The API endpoints are working correctly (e.g., https://agcararao.web.app/api/...)

### Troubleshooting

- **API Endpoints Not Working**: Ensure that the Firebase Functions deployment was successful. Check Firebase Console for any errors in the Functions logs.

- **Authentication Issues**: Verify that the Firebase Authentication configuration matches between your local development environment and production.

- **Database Connection**: Make sure your database connection strings are properly configured for production.

### Configuration Files

The deployment is configured through these files:

- **firebase.json**: Contains configuration for both hosting and functions
- **functions/package.json**: Dependencies for the Firebase Functions
- **functions/index.js**: Entry point for the API functions

### Updating the Deployment

Whenever you make changes to the application:

1. Make your code changes
2. Run `npm run deploy` to build and deploy the updated application

### Environment Variables

If your application uses environment variables, make sure to set them in the Firebase Functions configuration:

```bash
firbase functions:config:set key=value
```

Then access them in your code via `functions.config()`.