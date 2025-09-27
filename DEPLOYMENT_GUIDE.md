# Deployment Guide for www.primetimetransport-logictics.com

## Complete Go-Live Instructions for Hostinger

### Prerequisites
- Domain: primetimetransport-logictics.com (registered)
- Hostinger hosting account
- Access to Hostinger control panel

### Step 1: Build the Application
```bash
# Install dependencies
npm install

# Create production build
npm run build
```
This creates a `dist` folder with all production files.

### Step 2: Upload Files to Hostinger
1. Login to Hostinger control panel
2. Go to File Manager
3. Navigate to `public_html` directory
4. Upload all contents from the `dist` folder to `public_html`
5. Ensure `index.html` is in the root of `public_html`

### Step 3: Configure DNS Records
1. In Hostinger control panel, go to DNS Zone Editor
2. For domain: primetimetransport-logictics.com
3. Add/Update these records:

**A Records:**
- Name: `@` (root) → Points to: [Your Hostinger Server IP]
- Name: `www` → Points to: [Your Hostinger Server IP]

**CNAME Record (Alternative):**
- Name: `www` → Points to: `primetimetransport-logictics.com`

### Step 4: SSL Certificate Setup
1. In Hostinger control panel, go to SSL section
2. Enable SSL certificate for your domain
3. Force HTTPS redirects
4. Wait 10-15 minutes for SSL activation

### Step 5: Configure .htaccess (for React Router)
Create `.htaccess` file in `public_html` with:
```apache
Options -MultiViews
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteRule ^ index.html [QR,L]

# Force HTTPS
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
```

### Step 6: Test Your Domain
1. Wait 15 minutes to 48 hours for DNS propagation
2. Test these URLs:
   - https://www.primetimetransport-logictics.com
   - https://primetimetransport-logictics.com
3. Verify all pages load correctly
4. Test contact forms and functionality

### Step 7: Final Checks
- [ ] Domain loads without errors
- [ ] SSL certificate is active (green lock icon)
- [ ] All navigation links work
- [ ] Contact forms submit properly
- [ ] Mobile responsiveness
- [ ] Page load speed

### Troubleshooting

**If domain doesn't load:**
- Check DNS propagation: use online DNS checker tools
- Verify A records point to correct IP
- Clear browser cache

**If pages show 404 errors:**
- Ensure `.htaccess` file is uploaded
- Check file permissions (755 for folders, 644 for files)

**If SSL not working:**
- Wait longer for SSL activation
- Contact Hostinger support
- Check mixed content issues

### Contact Information
- Phone: (800) 505-2790
- Address: 5614 W Grand Parkway, Suite 102, #1048, Richmond, TX 77406
- Domain: www.primetimetransport-logictics.com

### Support
For technical issues, contact Hostinger support with this deployment guide.