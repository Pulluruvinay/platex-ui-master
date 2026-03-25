# PlateX UI - S3 + CloudFront Deployment Guide

## 🎯 Overview

Your Angular frontend is deployed to **AWS S3** with **CloudFront CDN** for global distribution.

**Current Setup:**
- **Production:** S3 bucket `platex` + CloudFront distribution `E3LUPOOHCR6S38`
- **Development:** S3 bucket `dev-platex` + CloudFront distribution `E17LFFZJJ2C42V`
- **Domain:** https://www.platex.co.uk (production)

---

## 🚀 Quick Deploy Commands

### **Production Deployment** (Recommended)

```bash
cd /Users/kalinka/Desktop/PlateX/platex-UI

# Full production deploy with version bump
npm run deploy-prod

# Production deploy without version bump
npm run deploy-prod-no-version
```

**What it does:**
1. Runs `versionify.sh` to increment version number
2. Builds Angular app in production mode (`ng build --configuration production`)
3. Runs `dist-fix.sh` to fix module types and copy files
4. Clears old files from S3 bucket `platex`
5. Uploads new files to S3
6. Invalidates CloudFront cache to serve fresh content

---

### **Development Deployment**

```bash
npm run deploy-dev
```

**What it does:**
1. Builds in development mode
2. Deploys to `dev-platex` S3 bucket
3. Invalidates dev CloudFront distribution

---

## 📋 Step-by-Step Manual Deployment

If you want to deploy manually or understand each step:

### **Step 1: Set AWS Profile**

```bash
export AWS_PROFILE=Platex
```

### **Step 2: Build the Application**

```bash
# Production build with version bump
npm run versionify
npm run build-prod

# OR production build without version
npm run build-prod-no-version
```

This creates optimized files in `./dist/platex/`

### **Step 3: Upload to S3**

```bash
# Clear old files
aws s3 rm s3://platex --recursive --profile Platex

# Upload new files
aws s3 cp ./dist/platex/ s3://platex --recursive --profile Platex
```

### **Step 4: Invalidate CloudFront Cache**

```bash
# Production CloudFront
aws cloudfront create-invalidation \
  --distribution-id E3LUPOOHCR6S38 \
  --paths "/*" \
  --profile Platex
```

**Important:** CloudFront invalidation takes 5-15 minutes to complete globally.

---

## 🔧 Available NPM Scripts

### **Production Commands**

| Command | Description |
|---------|-------------|
| `npm run deploy-prod` | Full production deployment with version bump |
| `npm run deploy-prod-no-version` | Production deployment without version bump |
| `npm run build-prod` | Build only (with version) |
| `npm run build-prod-no-version` | Build only (no version) |
| `npm run clear-prod-bucket` | Delete all files from production S3 |
| `npm run upload-prod-bucket` | Upload dist/ to production S3 |
| `npm run invalidate-prod` | Invalidate production CloudFront |
| `npm run list-invalidations-prod` | List recent CloudFront invalidations |

### **Development Commands**

| Command | Description |
|---------|-------------|
| `npm run deploy-dev` | Full dev deployment |
| `npm run build-dev` | Build for development |
| `npm run clear-dev-bucket` | Clear dev S3 bucket |
| `npm run upload-dev-bucket` | Upload to dev S3 |
| `npm run invalidate-dev` | Invalidate dev CloudFront |
| `npm run list-dev-bucket` | List files in dev S3 bucket |

### **Utility Commands**

| Command | Description |
|---------|-------------|
| `npm run versionify` | Increment version in package.json |
| `npm run dist-fix` | Fix build artifacts (module types, .well-known) |
| `npm start` | Run local dev server on port 4201 |
| `npm run build` | Generic production build |

---

## 📦 What Gets Deployed

After running `npm run build-prod`, the `dist/platex/` folder contains:

```
dist/platex/
├── index.html                     # Main HTML file
├── main.[hash].js                 # Main app bundle
├── polyfills.[hash].js            # Browser polyfills
├── runtime.[hash].js              # Webpack runtime
├── vendor.[hash].js               # Third-party libraries
├── styles.[hash].css              # Compiled styles
├── assets/                        # Static assets
│   ├── fonts/
│   ├── images/
│   └── payment/
├── .well-known/                   # Apple Pay verification
│   └── apple-developer-merchantid-domain-association
├── favicon.ico
└── 3rdpartylicenses.txt
```

All files are uploaded to S3 and served via CloudFront CDN.

---

## 🌐 CloudFront Distributions

### **Production Distribution**
- **ID:** `E3LUPOOHCR6S38`
- **Domain:** Points to `www.platex.co.uk` or `platex.co.uk`
- **S3 Origin:** `platex` bucket
- **Cache:** Aggressive caching for performance
- **HTTPS:** SSL/TLS certificate for secure connections

### **Development Distribution**
- **ID:** `E17LFFZJJ2C42V`
- **Domain:** `dev.platex.co.uk` (presumably)
- **S3 Origin:** `dev-platex` bucket

### **Additional CDN**
- **ID:** `E3SNYWM5IWODUP` (use `npm run invalidate-cdn`)

---

## 🔒 AWS Configuration

### **Required AWS Profile**

Your deployment uses the AWS profile named `Platex`. This profile should be configured in:

**`~/.aws/credentials`:**
```ini
[Platex]
aws_access_key_id = YOUR_ACCESS_KEY
aws_secret_access_key = YOUR_SECRET_KEY
```

**`~/.aws/config`:**
```ini
[profile Platex]
region = eu-west-2
output = json
```

### **Required Permissions**

The AWS user/role needs:
- **S3 Permissions:**
  - `s3:ListBucket` on `platex` and `dev-platex` buckets
  - `s3:PutObject` (upload files)
  - `s3:DeleteObject` (delete old files)
  - `s3:GetObject` (read files)

- **CloudFront Permissions:**
  - `cloudfront:CreateInvalidation`
  - `cloudfront:ListInvalidations`
  - `cloudfront:GetInvalidation`

---

## 🛠️ Build Process Details

### **1. Version Bump (`versionify.sh`)**

Increments the version in `package.json`:
```bash
./versionify.sh
# Changes: 2.0.257 → 2.0.258
```

### **2. Angular Build**

Production build with optimizations:
```bash
ng build --output-hashing=all --configuration production
```

**Optimizations:**
- Tree-shaking (removes unused code)
- Minification
- Output hashing (for cache busting)
- Source maps generated
- Bundle splitting

### **3. Post-Build Fixes (`dist-fix.sh`)**

```bash
./dist-fix.sh
```

**What it does:**
1. Fixes module type in `index.html` (compatibility fix)
2. Creates `.well-known` directory
3. Copies Apple Pay domain verification file

---

## 🧪 Testing After Deployment

### **1. Wait for CloudFront Invalidation**

Check invalidation status:
```bash
npm run list-invalidations-prod
```

Look for status: `Completed`

### **2. Test Production Site**

```bash
# Test main page
curl -I https://www.platex.co.uk

# Should return:
# HTTP/2 200
# content-type: text/html
# x-cache: Hit from cloudfront
```

### **3. Verify New Version**

1. Open https://www.platex.co.uk
2. Open browser console
3. Check for version logs or network tab for new hashed filenames

### **4. Clear Browser Cache**

If you see old content:
- Hard refresh: `Ctrl+Shift+R` (Windows/Linux) or `Cmd+Shift+R` (Mac)
- Or open in incognito/private mode

---

## 🚨 Troubleshooting

### **Issue: Deployment fails with "AccessDenied"**

**Solution:**
```bash
# Check AWS profile is set
echo $AWS_PROFILE
# Should output: Platex

# Re-export if needed
export AWS_PROFILE=Platex

# Test AWS access
aws s3 ls --profile Platex
```

### **Issue: CloudFront shows old content**

**Causes:**
1. Invalidation not complete (wait 5-15 minutes)
2. Browser cache not cleared
3. Wrong CloudFront distribution ID

**Solution:**
```bash
# Create new invalidation
npm run invalidate-prod

# Check status
npm run list-invalidations-prod

# Wait until Status: Completed
```

### **Issue: Build fails**

**Solution:**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Clear Angular cache
rm -rf .angular/cache

# Try build again
npm run build-prod
```

### **Issue: Files not uploading to S3**

**Solution:**
```bash
# Check S3 bucket exists
aws s3 ls s3://platex --profile Platex

# Try manual upload with verbose output
aws s3 cp ./dist/platex/ s3://platex --recursive --profile Platex --debug
```

---

## 📈 Deployment Workflow (Recommended)

### **For Production Releases:**

```bash
# 1. Test locally first
npm start
# Test at http://localhost:4201

# 2. Commit your changes
git add .
git commit -m "Feature: Add new functionality"
git push

# 3. Deploy to development first
npm run deploy-dev
# Test at dev.platex.co.uk

# 4. If dev looks good, deploy to production
npm run deploy-prod

# 5. Wait for CloudFront invalidation
npm run list-invalidations-prod

# 6. Test production
# Go to https://www.platex.co.uk

# 7. Monitor for errors
# Check browser console
# Check Sentry for errors
```

### **For Hotfixes:**

```bash
# Skip version bump for quick fixes
npm run deploy-prod-no-version
```

---

## 🔐 S3 Bucket Configuration

### **Bucket Settings (Production: `platex`)**

**Static Website Hosting:**
- Enabled
- Index document: `index.html`
- Error document: `index.html` (for Angular routing)

**Bucket Policy:**
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::platex/*"
    }
  ]
}
```

**CORS Configuration:**
```json
[
  {
    "AllowedHeaders": ["*"],
    "AllowedMethods": ["GET", "HEAD"],
    "AllowedOrigins": ["https://www.platex.co.uk", "https://platex.co.uk"],
    "ExposeHeaders": []
  }
]
```

---

## 🌍 CloudFront Configuration

### **Key Settings:**

**Origin:**
- Origin Domain: `platex.s3.amazonaws.com` or `platex.s3.eu-west-2.amazonaws.com`
- Origin Protocol: HTTP only (S3 static website endpoint)

**Behaviors:**
- Viewer Protocol: Redirect HTTP to HTTPS
- Allowed Methods: GET, HEAD, OPTIONS
- Cache Policy: Optimized for static content
- Compress Objects: Yes (gzip/brotli)

**Custom Error Responses:**
- 403 → `/index.html` (for Angular routing)
- 404 → `/index.html` (for Angular routing)

**SSL Certificate:**
- AWS Certificate Manager (ACM) certificate for `platex.co.uk` and `*.platex.co.uk`

---

## 📊 Cost Optimization

### **CloudFront Caching:**

CloudFront caches your static files globally, reducing:
- S3 data transfer costs
- Latency for users
- Load on S3

**Cache Durations:**
- HTML files: Short TTL (e.g., 5 minutes)
- JS/CSS with hashes: Long TTL (e.g., 1 year)
- Assets: Medium TTL (e.g., 1 day)

### **S3 Storage Class:**

For production bucket, use `STANDARD` storage class for best performance.

---

## 🎯 Summary

**To deploy to production:**
```bash
npm run deploy-prod
```

**What happens:**
1. ✅ Version bumped
2. ✅ Angular build (optimized)
3. ✅ Post-build fixes applied
4. ✅ Old files cleared from S3
5. ✅ New files uploaded to S3
6. ✅ CloudFront cache invalidated
7. ✅ Site live at www.platex.co.uk (after 5-15 min)

**Your deployment setup is already fully configured and ready to use!** 🎉

---

## 📞 Support

If you encounter issues:

1. Check AWS profile is set: `echo $AWS_PROFILE`
2. Test AWS access: `aws s3 ls --profile Platex`
3. Check invalidation status: `npm run list-invalidations-prod`
4. View CloudFront in AWS Console
5. Check S3 bucket contents

---

**Last Updated:** December 20, 2025  
**Frontend Version:** 2.0.257  
**Deployment:** AWS S3 + CloudFront  
**Status:** ✅ Production Ready

