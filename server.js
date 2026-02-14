// ============================================
// PRIMEFLOW3PL - MAIN SERVER FILE
// ============================================
// This is the heart of your website - it runs on Node.js
// and serves all your web pages to visitors

const express = require('express');
const path = require('path');

// Create the Express app (this is your web server)
const app = express();

// Set the port number (your website will run on localhost:3000)
const PORT = 3000;

// Tell Express where to find static files (CSS, JS, images)
app.use(express.static(path.join(__dirname, 'public')));

// ============================================
// ROUTES - These tell the server which HTML file to show
// ============================================

// Home page (Landing page)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// FBA Prep Services page
app.get('/fba-prep', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'fba-prep.html'));
});

// FBM Services page
app.get('/fbm', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'fbm.html'));
});

// Storage/Warehouse page
app.get('/storage', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'storage.html'));
});

// Delivery & Courier page
app.get('/delivery', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'delivery.html'));
});

// Payment page
app.get('/payment', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'payment.html'));
});

// ============================================
// START THE SERVER
// ============================================
app.listen(PORT, () => {
  console.log('');
  console.log('🚀 ============================================');
  console.log('🚀 PrimeFlow3pl Website is running!');
  console.log('🚀 ============================================');
  console.log(`🌐 Open your browser and go to: http://localhost:${PORT}`);
  console.log('');
  console.log('📝 To stop the server, press: Ctrl + C');
  console.log('');
});
