# Manual Deployment via AWS Console

## 🖱️ Deploy Without AWS CLI

You can deploy your Angular app manually through the AWS web interface.

---

## 📋 Step-by-Step Manual Deployment

### **Step 1: Build Your Application Locally**

```bash
cd /Users/kalinka/Desktop/PlateX/platex-UI

# Build for production
npm run build-prod
# OR without version bump:
npm run build-prod-no-version

# This creates files in: ./dist/platex/
```

---

### **Step 2: Upload to S3 via AWS Console**

#### **2.1 Open S3 Console**

1. Go to: https://s3.console.aws.amazon.com/
2. Sign in with your AWS credentials
3. Find and click on the **`platex`** bucket (for production)
   - Or **`dev-platex`** for development

#### **2.2 Clear Old Files (Important!)**

Before uploading new files, delete the old ones:

1. In the S3 bucket, select all files/folders:
   - Click the checkbox at the top to select all
   - You can use `Ctrl+A` (Windows/Linux) or `Cmd+A` (Mac)

2. Click **Delete** button

3. Type `permanently delete` in the confirmation box

4. Click **Delete objects**

#### **2.3 Upload New Files**

1. Click **Upload** button

2. Click **Add files** and **Add folder**

3. Navigate to: `/Users/kalinka/Desktop/PlateX/platex-UI/dist/platex/`

4. Select ALL files and folders:
   - `index.html`
   - `main.[hash].js`
   - `polyfills.[hash].js`
   - `runtime.[hash].js`
   - `vendor.[hash].js`
   - `styles.[hash].css`
   - `assets/` folder
   - `.well-known/` folder
   - All other files

5. **Important Settings:**
   - Scroll down to **Permissions**
   - Under **Predefined ACLs**, select **Grant public-read access**
   - Check the warning acknowledgment box
   
6. Click **Upload** at the bottom

7. Wait for upload to complete (may take 1-5 minutes depending on connection)

8. Click **Close** when done

---

### **Step 3: Invalidate CloudFront Cache**

After uploading to S3, you must clear CloudFront cache to serve new files.

#### **3.1 Open CloudFront Console**

1. Go to: https://console.aws.amazon.com/cloudfront/
2. Sign in if needed

#### **3.2 Find Your Distribution**

Look for:
- **Production:** Distribution ID `E3LUPOOHCR6S38`
- **Development:** Distribution ID `E17LFFZJJ2C42V`

Click on the Distribution ID

#### **3.3 Create Invalidation**

1. Click the **Invalidations** tab

2. Click **Create invalidation** button

3. In **Object paths**, enter:
   ```
   /*
   ```
   This means "invalidate everything"

4. Click **Create invalidation**

5. Wait 5-15 minutes for invalidation to complete
   - Status will show: **In Progress** → **Completed**

---

### **Step 4: Verify Deployment**

1. Wait for CloudFront invalidation to complete (check status in Invalidations tab)

2. Open your website:
   - Production: https://www.platex.co.uk
   - Development: https://dev.platex.co.uk

3. Hard refresh your browser:
   - Windows/Linux: `Ctrl + Shift + R`
   - Mac: `Cmd + Shift + R`

4. Check if new changes are visible

---

## 🖼️ Visual Guide

### **S3 Upload Process:**

```
AWS Console → S3 → platex bucket → Delete all → Upload
→ Add files/folders → dist/platex/* → Grant public-read
→ Upload → Wait → Close
```

### **CloudFront Invalidation:**

```
AWS Console → CloudFront → E3LUPOOHCR6S38 → Invalidations
→ Create invalidation → /* → Create → Wait 10 min → Done
```

---

## ⚡ Drag & Drop Upload (Easiest Method)

AWS Console supports drag-and-drop!

1. Open S3 bucket: https://s3.console.aws.amazon.com/s3/buckets/platex

2. Delete all existing files

3. Open Finder (Mac) or File Explorer (Windows):
   - Navigate to: `/Users/kalinka/Desktop/PlateX/platex-UI/dist/platex/`

4. **Select all files and folders** in the `platex` folder

5. **Drag and drop** them into the S3 console upload area

6. Set permissions to **Grant public-read access**

7. Click **Upload**

8. Invalidate CloudFront (see Step 3 above)

---

## 🔒 Setting Correct Permissions

If files are not publicly accessible after upload:

### **Option 1: Set During Upload**

When uploading:
- Expand **Permissions** section
- Select **Grant public-read access (recommended)**
- Acknowledge the warning

### **Option 2: Fix After Upload**

If you forgot to set permissions:

1. In S3 bucket, select all files
2. Click **Actions** → **Make public using ACL**
3. Click **Make public**

### **Option 3: Bucket Policy (Best Practice)**

Set a bucket policy once, applies to all files:

1. Go to S3 bucket → **Permissions** tab
2. Scroll to **Bucket policy**
3. Click **Edit**
4. Paste this policy:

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

5. Click **Save changes**

Now all files are automatically public!

---

## 📊 Comparison: CLI vs Manual Console

| Feature | AWS CLI | Manual Console |
|---------|---------|----------------|
| **Speed** | ⚡ Fast (seconds) | 🐌 Slow (minutes) |
| **Automation** | ✅ Fully automated | ❌ Manual steps |
| **Bulk Upload** | ✅ Easy | ⚠️ Tedious |
| **Setup Required** | ⚠️ Need AWS CLI + credentials | ✅ Just login |
| **Repeatable** | ✅ Run one command | ❌ Repeat all steps |
| **Error Prone** | ✅ Low | ⚠️ Medium |
| **Best For** | Regular deployments | One-time or emergency |

---

## 🚨 Common Issues

### **Issue: Files uploaded but site shows 403 Forbidden**

**Solution:**
- Files are not public
- Select all files → Actions → Make public using ACL
- Or set bucket policy (see above)

### **Issue: Uploaded files but seeing old content**

**Solutions:**
1. Did you create CloudFront invalidation? (Required!)
2. Wait 10-15 minutes for invalidation to complete
3. Hard refresh browser (`Ctrl+Shift+R` or `Cmd+Shift+R`)
4. Try incognito/private browsing mode

### **Issue: index.html downloads instead of displaying**

**Solution:**
- Wrong content type set during upload
- Re-upload `index.html` with correct content type:
  1. Delete `index.html`
  2. Upload again
  3. Before clicking Upload, expand **Properties**
  4. Set **Content-Type** to `text/html`
  5. Upload

### **Issue: CSS/JS files not loading**

**Solution:**
- Check browser console for errors
- Verify all files uploaded correctly (check file names match)
- Check if files are public (try opening direct URL)
- Create CloudFront invalidation

---

## 🎯 Quick Checklist

Before deploying manually:

- [ ] Build completed: `npm run build-prod`
- [ ] Files exist in: `./dist/platex/`
- [ ] Logged into AWS Console
- [ ] Opened correct S3 bucket (`platex` for prod)
- [ ] Deleted all old files from bucket
- [ ] Uploaded ALL files from `dist/platex/`
- [ ] Set files to public-read
- [ ] Created CloudFront invalidation (`/*`)
- [ ] Waited 10-15 minutes
- [ ] Tested website with hard refresh

---

## 💡 Pro Tips

1. **Use Browser Bookmarks:**
   - Bookmark S3 bucket: https://s3.console.aws.amazon.com/s3/buckets/platex
   - Bookmark CloudFront: https://console.aws.amazon.com/cloudfront/v3/home#/distributions/E3LUPOOHCR6S38

2. **Zip Upload (Not Recommended):**
   - Don't upload as zip - S3 won't unzip
   - Must upload individual files and folders

3. **Check Upload Progress:**
   - Watch the upload progress bar
   - Don't close browser until complete

4. **Invalidation Costs:**
   - First 1,000 paths free per month
   - Using `/*` counts as 1 path
   - More info: https://aws.amazon.com/cloudfront/pricing/

5. **Partial Updates:**
   - If only one file changed (e.g., `index.html`)
   - You can upload just that file
   - Still need CloudFront invalidation

---

## 🔗 Quick Links

- **S3 Console:** https://s3.console.aws.amazon.com/
- **CloudFront Console:** https://console.aws.amazon.com/cloudfront/
- **Production Bucket:** https://s3.console.aws.amazon.com/s3/buckets/platex
- **Dev Bucket:** https://s3.console.aws.amazon.com/s3/buckets/dev-platex
- **Production Distribution:** https://console.aws.amazon.com/cloudfront/v3/home#/distributions/E3LUPOOHCR6S38
- **Dev Distribution:** https://console.aws.amazon.com/cloudfront/v3/home#/distributions/E17LFFZJJ2C42V

---

## 🎬 Full Manual Deploy Process (Summary)

```bash
# 1. Build locally
cd /Users/kalinka/Desktop/PlateX/platex-UI
npm run build-prod
```

**2. Upload to S3:**
- Open: https://s3.console.aws.amazon.com/s3/buckets/platex
- Delete all files
- Upload all from `dist/platex/`
- Set public-read access
- Wait for upload

**3. Invalidate CloudFront:**
- Open: https://console.aws.amazon.com/cloudfront/v3/home#/distributions/E3LUPOOHCR6S38
- Invalidations tab → Create invalidation
- Path: `/*`
- Wait 10-15 minutes

**4. Test:**
- Open: https://www.platex.co.uk
- Hard refresh

---

## 🆚 When to Use Manual vs CLI

**Use Manual Console When:**
- ✅ Don't have AWS CLI configured
- ✅ One-time deployment
- ✅ Emergency fix needed quickly
- ✅ Learning/understanding the process
- ✅ Don't want to install AWS CLI

**Use CLI When:**
- ✅ Regular deployments
- ✅ Already have AWS CLI setup
- ✅ Want automation
- ✅ CI/CD pipeline
- ✅ Multiple deployments per day

---

**Both methods work perfectly! Choose what's easier for you.** 🚀

If you deploy often, I recommend setting up AWS CLI (one-time setup, then super fast deployments forever).

If you deploy rarely, manual console upload works great!


