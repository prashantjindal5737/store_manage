# Store Rating App - Deployment Guide

## 🚀 Deployment Steps

### 1. Deploy Backend to Railway

#### Create Railway Account
1. Go to [Railway.app](https://railway.app)
2. Sign up/Sign in with GitHub

#### Deploy Backend
1. Click "New Project" → "Deploy from GitHub"
2. Connect your GitHub repo
3. Select the `backend` folder for deployment
4. Add environment variables:
   ```
   DATABASE_URL=mysql://user:password@host:port/database
   JWT_SECRET=your-secret-key-here
   NODE_ENV=production
   PORT=5001
   ```

#### Database Setup on Railway
1. Add MySQL plugin to your Railway project
2. Copy the database URL from Railway dashboard
3. Run the schema setup:
   ```bash
   railway run mysql -h <host> -u <user> -p<password> < database/schema.sql
   ```

### 2. Deploy Frontend to Vercel

#### Install Vercel CLI
```bash
npm install -g vercel
```

#### Deploy Frontend
```bash
cd frontend
vercel --prod
```

#### Configure Environment Variables
Set in Vercel dashboard:
```
VITE_API_URL=https://your-railway-backend-url.vercel.app/api
```

### 3. Update Frontend API Calls

The frontend will automatically use the deployed backend URL.

## 📁 Project Structure for Deployment

```
store-rating-app/
├── backend/          # Deploy to Railway
│   ├── server.js
│   ├── package.json
│   └── ...
├── frontend/         # Deploy to Vercel
│   ├── dist/        # Built files
│   ├── vercel.json  # Vercel config
│   └── ...
└── database/
    └── schema.sql
```

## 🔧 Environment Variables

### Backend (.env)
```
DATABASE_URL=mysql://user:password@host:port/database
JWT_SECRET=your-super-secret-jwt-key
NODE_ENV=production
PORT=5001
```

### Frontend (.env)
```
VITE_API_URL=https://your-backend-url.com/api
```

## 🌐 Live URLs

After deployment:
- **Frontend**: https://your-app.vercel.app
- **Backend**: https://your-backend.railway.app

## 🧪 Testing Live App

1. Visit your Vercel frontend URL
2. Try logging in with existing accounts
3. Test creating users/stores
4. Verify ratings work

## 🔄 Updates

To update your app:
1. Push changes to GitHub
2. Railway/Vercel will auto-deploy
3. Or manually redeploy: `vercel --prod` (frontend)