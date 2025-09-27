# Primetime Transportation & Logistics

A modern logistics and transportation company website built with React, TypeScript, and Tailwind CSS.

## Domain Information

**Custom Domain:** www.primetimetransport-logictics.com

## Go-Live Instructions for Hostinger

### Step 1: Build and Deploy
1. Run `npm run build` to create production build
2. Upload the `dist` folder contents to your Hostinger hosting directory

### Step 2: Configure DNS in Hostinger
1. Login to Hostinger control panel
2. Go to DNS Zone Editor for primetimetransport-logictics.com
3. Add/Update these records:
   - **A Record**: Point `www` to your server IP address
   - **A Record**: Point `@` (root domain) to your server IP address
   - **CNAME Record**: Point `www` to `primetimetransport-logictics.com` (alternative)

### Step 3: SSL Certificate
1. Enable SSL certificate in Hostinger control panel
2. Force HTTPS redirects

### Step 4: Domain Propagation
- DNS changes take 15 minutes to 48 hours
- Test your domain: www.primetimetransport-logictics.com

## Technical Stack
- React 18 with TypeScript
- Vite for build tooling
- Tailwind CSS for styling
- Supabase for backend services
- React Router for navigation

## Features
- Responsive design
- Contact forms
- Service tracking
- Quote requests
- Admin panel
- Modern UI components

## Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm run preview
```

## Contact Information
- Phone: (800) 505-2790
- Address: 5614 W Grand Parkway, Suite 102, #1048, Richmond, TX 77406
- Domain: www.primetimetransport-logictics.com