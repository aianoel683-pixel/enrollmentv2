# Vercel Deployment Guide for EnrollMaster

## Overview
This document provides instructions for deploying the EnrollMaster application to Vercel.

## Prerequisites
- Node.js and npm installed
- Vercel CLI installed (`npm install -g vercel`)
- Vercel account

## Deployment Steps

### 1. Install Vercel CLI (if not already installed)
```bash
npm install -g vercel
```

### 2. Login to Vercel
```bash
vercel login
```

### 3. Deploy to Vercel
Run the deployment command:
```bash
npm run deploy:vercel
```

Or manually:
```bash
vercel --prod
```

## Configuration Files

### vercel.json
This file configures Vercel deployment settings:
```json
{
  "version": 2,
  "builds": [
    {
      "src": "client/package.json",
      "use": "@vercel/static-build",
      "config": {
        "distDir": "dist/public"
      }
    },
    {
      "src": "server/index.ts",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/api/(.*)",
      "dest": "server/index.ts"
    },
    {
      "src": "/(.*)",
      "dest": "/client/dist/public/$1"
    }
  ]
}
```

## Environment Variables
If your application uses environment variables, you can set them in the Vercel dashboard or using the Vercel CLI:

```bash
vercel env add
```

## Troubleshooting
- If you encounter build errors, check the Vercel deployment logs
- For API connection issues, verify your environment variables are correctly set
- For database connection problems, ensure your database is accessible from Vercel's servers

## Differences from Firebase Deployment
- Vercel handles both frontend and backend without requiring separate configuration for functions
- Vercel automatically handles HTTPS and custom domains
- Vercel provides automatic preview deployments for pull requests