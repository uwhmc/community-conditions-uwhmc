# UWHMC Community Conditions Dashboard

Interactive dashboard displaying social determinants of health data for Harvey & Marion Counties, Kansas.

Built for **United Way of Harvey & Marion Counties**.

---

## How to Deploy (Step-by-Step)

You'll need a GitHub account and a Vercel account (both free). This should take about 10 minutes.

### Step 1: Create a GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. Name the repository: `uwhmc-community-conditions` (or whatever you prefer)
3. Set it to **Public** or **Private** (either works)
4. **Do NOT** check "Add a README file" (we already have one)
5. Click **Create repository**

### Step 2: Upload the Project Files

**Option A — Upload via GitHub.com (easiest, no code needed):**

1. On your new empty repository page, click **"uploading an existing file"** link
2. Drag the entire contents of this project folder into the upload area
   - Make sure you're uploading the *contents* (all the files/folders), not the outer folder itself
   - You should see: `package.json`, `vite.config.js`, `index.html`, `README.md`, `src/` folder, `public/` folder
3. Add a commit message like "Initial dashboard upload"
4. Click **Commit changes**

**Option B — Using Git on your computer (if comfortable with command line):**

```bash
cd uwhmc-dashboard
git init
git add .
git commit -m "Initial dashboard"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/uwhmc-community-conditions.git
git push -u origin main
```

### Step 3: Deploy on Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. Click **"Import"** next to your `uwhmc-community-conditions` repository
3. Vercel will auto-detect the Vite framework. Leave all settings as-is.
4. Click **Deploy**
5. Wait about 60 seconds. Done!

You'll get a live URL like: `https://uwhmc-community-conditions.vercel.app`

### Step 4: Embed on Your Website

Copy and paste this HTML wherever you want the dashboard to appear:

```html
<iframe
  src="https://YOUR-PROJECT-NAME.vercel.app"
  width="100%"
  height="900"
  frameborder="0"
  style="border: none; border-radius: 8px;"
  title="UWHMC Community Conditions Dashboard"
></iframe>
```

Replace `YOUR-PROJECT-NAME.vercel.app` with the actual URL Vercel gives you.

**Tip:** Most website platforms have an "Embed" or "Custom HTML" block you can use for this. In WordPress, use the "Custom HTML" block. In Squarespace, use a "Code" block. In GoDaddy Website Builder, use the "HTML" section.

---

## Optional: Custom Domain

If you want the dashboard at something like `dashboard.uwhmc.org`:

1. In Vercel, go to your project Settings > Domains
2. Add `dashboard.uwhmc.org`
3. Vercel will give you DNS records to add at your domain registrar
4. Once DNS propagates (usually minutes, sometimes up to 24 hours), you're set

---

## Updating the Dashboard

When you need to update data:

1. Edit `src/Dashboard.jsx` in GitHub (click the file, then the pencil icon)
2. Find the numbers you want to change and update them
3. Click **Commit changes**
4. Vercel automatically redeploys within ~60 seconds

---

## Data Sources

- U.S. Census Bureau ACS 2023
- United For ALICE 2024
- Child Care Aware of Kansas PIT Data (March 2026)
- County Health Rankings 2025
- Kansas Action for Children (2024 Kids Count Data Book)
- Kansas Appleseed
- Center for Healthcare Quality & Payment Reform
- Manatt Health / REACH Healthcare Foundation
- Redfin, Zillow
- CEDBR Kansas Economic Outlook
- Kansas Children's Cabinet
- UWHMC Resource Navigation Data (FY2025-26)

---

*Prepared for United Way of Harvey & Marion Counties, March 2026.*
