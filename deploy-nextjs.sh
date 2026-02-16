#!/bin/bash

# PrimeFlow3pl Next.js Deployment Script
# This script automates the deployment process on Ubuntu EC2

set -e  # Exit on any error

# Configuration - UPDATE THESE VALUES
DOMAIN_NAME="your-domain.com"  # Replace with your actual domain
EC2_IP=$(curl -s http://checkip.amazonaws.com)  # Auto-detect public IP
APP_DIR="/var/www/primeflow3pl"
APP_NAME="primeflow3pl"

echo "🚀 Starting PrimeFlow3pl Next.js deployment..."
echo "📍 EC2 Public IP: $EC2_IP"
echo "🌐 Domain: $DOMAIN_NAME"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if running as root
if [ "$EUID" -eq 0 ]; then
    print_error "Please don't run this script as root. Run as ubuntu user."
    exit 1
fi

# Update system packages
print_status "Updating system packages..."
sudo apt update && sudo apt upgrade -y

# Install Node.js
print_status "Installing Node.js..."
if ! command -v node &> /dev/null; then
    curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
    sudo apt-get install -y nodejs
else
    print_warning "Node.js is already installed"
fi

# Install PM2
print_status "Installing PM2..."
if ! command -v pm2 &> /dev/null; then
    sudo npm install -g pm2
else
    print_warning "PM2 is already installed"
fi

# Install Nginx
print_status "Installing Nginx..."
if ! command -v nginx &> /dev/null; then
    sudo apt install -y nginx
else
    print_warning "Nginx is already installed"
fi

# Install Git
print_status "Installing Git..."
if ! command -v git &> /dev/null; then
    sudo apt install -y git
else
    print_warning "Git is already installed"
fi

# Create application directory
print_status "Creating application directory..."
sudo mkdir -p $APP_DIR
sudo chown ubuntu:ubuntu $APP_DIR

# Copy application files (assuming script is run from the app directory)
print_status "Copying application files..."
cp -r * $APP_DIR/
cd $APP_DIR

# Install dependencies
print_status "Installing Node.js dependencies..."
npm install

# Build Next.js application
print_status "Building Next.js application..."
npm run build

# Create logs directory
mkdir -p logs

# Configure Nginx
print_status "Configuring Nginx for Next.js..."
sudo tee /etc/nginx/sites-available/$APP_NAME > /dev/null <<EOF
server {
    listen 80;
    server_name $DOMAIN_NAME $EC2_IP;

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "no-referrer-when-downgrade" always;
    add_header Content-Security-Policy "default-src 'self' http: https: data: blob: 'unsafe-inline'" always;

    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_proxied expired no-cache no-store private must-revalidate auth;
    gzip_types text/plain text/css text/xml text/javascript application/x-javascript application/xml+rss application/javascript application/json;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_cache_bypass \$http_upgrade;

        # Timeout settings
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }

    # Static file caching
    location /_next/static/ {
        alias $APP_DIR/.next/static/;
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Static assets
    location /images/ {
        alias $APP_DIR/public/images/;
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Error pages
    error_page 404 /404.html;
    error_page 500 502 503 504 /50x.html;
    
    location = /50x.html {
        root /usr/share/nginx/html;
    }
}
EOF

# Enable Nginx site
print_status "Enabling Nginx site..."
sudo ln -sf /etc/nginx/sites-available/$APP_NAME /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default

# Test Nginx configuration
print_status "Testing Nginx configuration..."
sudo nginx -t

# Restart Nginx
print_status "Restarting Nginx..."
sudo systemctl restart nginx
sudo systemctl enable nginx

# Start application with PM2
print_status "Starting Next.js application with PM2..."
if [ -f "ecosystem.config.js" ]; then
    pm2 start ecosystem.config.js
else
    pm2 start npm --name "$APP_NAME" -- start
fi

# Save PM2 configuration
pm2 save

# Setup PM2 startup script
print_status "Setting up PM2 startup..."
pm2 startup | grep "sudo" | bash

# Configure firewall
print_status "Configuring firewall..."
sudo ufw allow 'Nginx Full'
sudo ufw allow ssh
sudo ufw --force enable

# Print deployment summary
echo ""
echo "🎉 ============================================"
echo "🎉 PrimeFlow3pl Next.js Deployment Complete!"
echo "🎉 ============================================"
echo ""
echo "📍 Application URL: http://$EC2_IP"
echo "📍 Domain URL: http://$DOMAIN_NAME"
echo ""
echo "📊 Application Status:"
pm2 status
echo ""
echo "🔧 Useful Commands:"
echo "   - View logs: pm2 logs $APP_NAME"
echo "   - Restart app: pm2 restart $APP_NAME"
echo "   - Stop app: pm2 stop $APP_NAME"
echo "   - Monitor: pm2 monit"
echo "   - Nginx status: sudo systemctl status nginx"
echo "   - Rebuild app: cd $APP_DIR && npm run build && pm2 restart $APP_NAME"
echo ""
echo "📝 Next Steps:"
echo "   1. Update your domain DNS to point to: $EC2_IP"
echo "   2. Consider setting up SSL with: sudo certbot --nginx -d $DOMAIN_NAME"
echo "   3. Set up monitoring and backups"
echo ""
echo "✅ Deployment completed successfully!"
