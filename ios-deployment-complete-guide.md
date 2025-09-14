# Complete iOS Deployment Guide (Free with GitHub Actions)

## Prerequisites (Required)
1. **Apple Developer Account** ($99/year - REQUIRED for App Store)
2. **GitHub account** (free)
3. **Your React app code** (already have this)

## Step 1: Apple Developer Account Setup
1. Go to https://developer.apple.com/programs/
2. Click "Enroll" and pay $99/year
3. Complete verification (can take 24-48 hours)
4. Once approved, go to https://appstoreconnect.apple.com/

## Step 2: Create App Store Connect API Key
1. Login to App Store Connect
2. Go to "Users and Access" → "Keys" tab
3. Click "+" to create new key
4. Name: "GitHub Actions"
5. Access: "Developer"
6. Click "Generate"
7. **DOWNLOAD the .p8 file immediately** (you can't download again!)
8. Note the Key ID and Issuer ID

## Step 3: Create Your App in App Store Connect
1. Go to "My Apps" → "+" → "New App"
2. Fill in:
   - Platform: iOS
   - Name: Your app name
   - Primary Language: English
   - Bundle ID: com.yourname.yourapp (must be unique)
   - SKU: your-app-name

## Step 4: Configure GitHub Secrets
1. Go to your GitHub repository
2. Settings → Secrets and variables → Actions
3. Add these secrets (click "New repository secret"):

**Required Secrets:**
- `APPLE_API_KEY_ID`: The Key ID from Step 2
- `APPLE_API_ISSUER_ID`: The Issuer ID from Step 2
- `APPLE_API_PRIVATE_KEY`: Open the .p8 file in notepad, copy ALL content
- `APPLE_BUNDLE_ID`: com.yourname.yourapp (from Step 3)

## Step 5: Update Your App Configuration
Update `capacitor.config.ts` with your bundle ID:
```typescript
bundleId: 'com.yourname.yourapp'
```

## Step 6: Deploy (The Easy Part!)
1. Commit and push your code to GitHub
2. GitHub Actions will automatically:
   - Build your iOS app
   - Upload to App Store Connect
   - You'll get email notifications

## Step 7: Submit for Review
1. Go back to App Store Connect
2. Your app build will appear in "TestFlight"
3. Fill in app details (description, screenshots, etc.)
4. Submit for App Store review

## Timeline
- Apple Developer approval: 1-2 days
- First build: ~20 minutes
- App Store review: 1-7 days

## Cost Breakdown
- Apple Developer: $99/year (required)
- GitHub Actions: FREE (2000 minutes/month)
- **Total: $99/year**

## Need Help?
Check GitHub Actions logs if build fails. Most common issues:
- Wrong bundle ID
- Missing/incorrect API keys
- Certificate issues (auto-handled by GitHub Actions)