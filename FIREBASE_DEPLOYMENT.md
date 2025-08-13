# Firebase Deployment Guide

## Overview
This document provides instructions for deploying the EnrollMaster application to Firebase Hosting.

## Prerequisites
- Node.js and npm installed
- Firebase CLI installed (`npm install -g firebase-tools`)
- Firebase account with a project created

## Deployment Steps

### 1. Build the Application
Run the build command to create production-ready files:
```bash
npm run build
```

This will:
- Build the React client application using Vite
- Bundle the server code using esbuild
- Output client files to `dist/public` directory

### 2. Deploy to Firebase
Deploy the application to Firebase Hosting:
```bash
npm run deploy
```

Or manually:
```bash
firebase deploy --only hosting
```

## Configuration Files

### firebase.json
This file configures Firebase Hosting settings:
```json
{
  "hosting": {
    "public": "dist/public",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ],
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ]
  }
}
```

### .firebaserc
This file links your local project to your Firebase project:
```json
{
  "projects": {
    "default": "agcararao"
  }
}
```

## Hosting URL
After deployment, the application is accessible at: https://agcararao.web.app

## Troubleshooting
- If you encounter permission issues, ensure you're logged in with `firebase login`
- For build errors, check the console output for specific error messages
- For deployment errors, verify your Firebase project settings in the Firebase Console