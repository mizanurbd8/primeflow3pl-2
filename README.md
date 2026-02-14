# PrimeFlow3pl Website - Complete Setup Guide

Welcome! This is your complete, production-ready 3PL website built with Node.js. This guide will walk you through everything step-by-step.

---

## 📋 What You Have

A fully functional 6-page website:
- **Landing Page** (Home) - Services, pricing, testimonials, contact form
- **FBA Prep Page** - Amazon FBA preparation services
- **FBM Page** - Fulfillment by Merchant services  
- **Storage Page** - Warehousing solutions
- **Delivery Page** - Global shipping services
- **Payment Page** - Bank details and billing info

---

## 🚀 STEP-BY-STEP INSTALLATION (Windows)

### Step 1: Make Sure Node.js is Installed

1. Open **Command Prompt** (press Windows key, type "cmd", press Enter)
2. Type: `node --version`
3. If you see a version number (like v20.x.x), you're good! 
4. If you get an error, go back and install Node.js from https://nodejs.org

### Step 2: Get Your Website Files

1. You should have a folder called `primeflow3pl` with all your website files
2. Place this folder somewhere easy to find (like your Desktop or Documents)

### Step 3: Open Command Prompt in Your Project Folder

**Option A - Easy Way:**
1. Open the `primeflow3pl` folder in File Explorer
2. Click on the address bar at the top (where it shows the folder path)
3. Type `cmd` and press Enter
4. A Command Prompt will open in that folder

**Option B - Manual Way:**
1. Open Command Prompt
2. Type: `cd Desktop\primeflow3pl` (or wherever you put the folder)
3. Press Enter

### Step 4: Install Dependencies

In the Command Prompt, type:
```
npm install
```

Press Enter and wait. This downloads the Express.js library that your website needs.

You'll see some text scrolling - that's normal! Wait until you see your cursor again.

### Step 5: Start Your Website!

Type this command:
```
npm start
```

You should see:
```
🚀 ============================================
🚀 PrimeFlow3pl Website is running!
🚀 ============================================
🌐 Open your browser and go to: http://localhost:3000
```

### Step 6: View Your Website

1. Open any web browser (Chrome, Firefox, Edge, etc.)
2. In the address bar, type: `localhost:3000`
3. Press Enter

**🎉 Your website is now live on your computer!**

---

## 🛑 How to Stop the Server

When you're done and want to stop the website:

1. Go back to the Command Prompt window
2. Press: `Ctrl + C`
3. If it asks "Terminate batch job? (Y/N)", type `Y` and press Enter

---

## 📁 File Structure Explained

```
primeflow3pl/
│
├── server.js              ← The Node.js server (the engine)
├── package.json           ← List of dependencies
│
├── public/                ← Static files (CSS, JS, images)
│   ├── css/
│   │   └── style.css     ← All styling (colors, fonts, layouts)
│   ├── js/
│   │   └── main.js       ← Interactive features (menus, animations)
│   └── images/           ← Put your images here
│
└── views/                 ← Your HTML pages
    ├── index.html        ← Landing page
    ├── fba-prep.html     ← FBA Prep page
    ├── fbm.html          ← FBM page
    ├── storage.html      ← Storage page
    ├── delivery.html     ← Delivery page
    └── payment.html      ← Payment page
```

---

## ✏️ How to Customize Your Website

### Change Colors (Easy!)

1. Open `public/css/style.css` in Notepad or Windsurf
2. At the very top, you'll see:
```css
:root {
  --primary-color: #ffb343;    /* Your golden/orange color */
  --secondary-color: #FFFFFF;  /* White */
  --dark-color: #1a1a1a;       /* Dark text */
  ...
}
```
3. Change the color codes to your brand colors
4. Save the file
5. Refresh your browser (F5) to see changes

### Change Text Content

1. Open any HTML file in `views/` folder (like `index.html`)
2. Look for comments like: `<!-- HERO SECTION START -->`
3. Edit the text between HTML tags:
```html
<h1>Your New Headline Here</h1>
<p>Your new paragraph text here</p>
```
4. Save and refresh browser

### Add Your Contact Information

1. Open each HTML file
2. Find the footer section (at the bottom)
3. Replace placeholder contact info:
```html
<p>📧 Email: info@primeflow3pl.com</p>          ← Change this
<p>📞 USA: +1 (555) 123-4567</p>                ← Change this
<p>📞 Bangladesh: +880 1XXX-XXXXXX</p>          ← Change this
```

### Add Your Bank Details

1. Open `views/payment.html`
2. Find the bank details sections
3. Replace `[Your Bank Name]`, `[Your Account Number]`, etc. with your real info

### Add Images

1. Put your images in the `public/images/` folder
2. In your HTML, use:
```html
<img src="/images/your-photo.jpg" alt="Description">
```

---

## 🎨 How to Add Lottie Animations

Lottie animations make your website look super professional!

### Step 1: Get an Animation

1. Go to https://lottiefiles.com/
2. Search for "logistics", "delivery", "warehouse", etc.
3. Download the JSON file (free animations available)

### Step 2: Add to Your Website

1. Put the downloaded JSON file in `public/animations/` folder
2. Open the HTML page where you want the animation
3. Find the div with `id="hero-lottie"` or similar
4. Add this JavaScript before the closing `</body>` tag:

```html
<script>
  lottie.loadAnimation({
    container: document.getElementById('hero-lottie'),
    renderer: 'svg',
    loop: true,
    autoplay: true,
    path: '/animations/your-animation-name.json'
  });
</script>
```

The Lottie library is already included - just add your animations!

---

## 🌐 How to Use This with Windsurf

### Opening in Windsurf:

1. Open Windsurf IDE
2. Click "File" → "Open Folder"
3. Select your `primeflow3pl` folder
4. All files will appear in the left sidebar

### Editing in Windsurf:

- Click any file to edit it
- Windsurf has autocomplete and syntax highlighting
- Save with `Ctrl + S`
- You can ask Windsurf's AI to help modify code!

### Running from Windsurf Terminal:

1. In Windsurf, open the terminal (View → Terminal)
2. Type: `npm install` (first time only)
3. Type: `npm start`
4. Visit `localhost:3000` in your browser

---

## 🔧 Troubleshooting

### Problem: "Port 3000 is already in use"

**Solution:** 
- Another program is using port 3000
- Stop that program, or change the port in `server.js`:
```javascript
const PORT = 3001;  // Change to 3001, 3002, etc.
```

### Problem: "Cannot find module 'express'"

**Solution:**
- You forgot to run `npm install`
- Go to your project folder in Command Prompt
- Run: `npm install`

### Problem: CSS/Styling not showing

**Solution:**
- Make sure your server is running
- Clear your browser cache (Ctrl + Shift + Delete)
- Hard refresh (Ctrl + F5)

### Problem: Changes not appearing

**Solution:**
- Save your file (Ctrl + S)
- Refresh browser (F5)
- If still not working, stop server (Ctrl + C) and restart (`npm start`)

---

## 📱 Mobile-Friendly

Your website is already responsive! It automatically looks great on:
- Desktop computers
- Tablets
- Mobile phones

Test it by resizing your browser window!

---

## 🎯 Next Steps

### Before Going Live:

1. **Replace ALL placeholder text:**
   - Company address
   - Phone numbers
   - Email addresses
   - Bank account details

2. **Add real images:**
   - Upload photos to `public/images/`
   - Replace emoji icons with real service photos

3. **Test everything:**
   - Click all navigation links
   - Fill out contact forms
   - Test on mobile (resize browser)

4. **Get a domain name:**
   - Buy from GoDaddy, Namecheap, etc.
   - Your website will be "yourname.com" instead of "localhost"

5. **Get hosting:**
   - Deploy to Vercel, Netlify, or Heroku (all have free tiers)
   - Or use a VPS like DigitalOcean

---

## 💡 Pro Tips

### For Better Performance:
- Compress images before adding them (use tinypng.com)
- Keep images under 500KB each

### For SEO:
- Fill in all the `<title>` and `<meta description>` tags
- Use descriptive text instead of "click here"
- Add alt text to images

### For Security (when going live):
- Use HTTPS (hosting providers usually provide this free)
- Keep Node.js and npm packages updated
- Don't commit sensitive info (like real bank details) to GitHub

---

## 🆘 Need Help?

If you get stuck:
1. Read the error message carefully
2. Google the error message
3. Ask AI (like Claude or ChatGPT) for help
4. Check Node.js/Express.js documentation

---

## 📝 Quick Command Reference

```bash
# Install dependencies (first time only)
npm install

# Start the website
npm start

# Stop the server
Ctrl + C (then Y and Enter)

# Check Node.js version
node --version

# Check npm version
npm --version
```

---

## 🎉 You're All Set!

Your professional 3PL website is ready to customize and launch. Take it one step at a time, and don't hesitate to ask AI for help with specific customizations.

**Good luck with your business!** 🚀

---

**Built with:** Node.js, Express.js, HTML5, CSS3, JavaScript  
**Optimized for:** Windows, beginner-friendly, production-ready
