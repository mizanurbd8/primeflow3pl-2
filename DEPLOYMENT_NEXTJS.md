# PrimeFlow3pl Next.js AWS EC2 Deployment Guide

## Overview
This guide will help you deploy your Next.js PrimeFlow3pl application to an AWS EC2 Ubuntu instance.

## Prerequisites
- AWS account with EC2 access
- Domain name (optional, but recommended)
- SSH client (PuTTY for Windows, Terminal for Mac/Linux)

## Step 1: Launch EC2 Instance

1. **Go to AWS EC2 Console**
   - Navigate to EC2 Dashboard
   - Click "Launch Instances"

2. **Configure Instance**
   - **Name**: PrimeFlow3pl-NextJS
   - **AMI**: Ubuntu Server 22.04 LTS
   - **Instance Type**: t3.small or higher (Next.js needs more memory)
   - **Key Pair**: Create or select an SSH key pair
   - **Security Group**: Configure with these rules:
     - SSH (Port 22): Your IP address
     - HTTP (Port 80): Anywhere (0.0.0.0/0)
     - HTTPS (Port 443): Anywhere (0.0.0.0/0)

3. **Storage**
   - Minimum 20GB recommended for Next.js build files

4. **Launch Instance**

## Step 2: Connect to EC2 Instance

```bash
# Using SSH key
ssh -i "your-key.pem" ubuntu@your-ec2-public-ip
```

## Step 3: Setup Server Environment

```bash
# Update system packages
sudo apt update && sudo apt upgrade -y

# Install Node.js (NodeSource repository for latest LTS)
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PM2 for process management
sudo npm install -g pm2

# Install Nginx for reverse proxy
sudo apt install -y nginx

# Install Git
sudo apt install -y git

# Verify installations
node --version
npm --version
pm2 --version
nginx --version
```

## Step 4: Deploy Application Code

```bash
# Create application directory
sudo mkdir -p /var/www/primeflow3pl
sudo chown ubuntu:ubuntu /var/www/primeflow3pl
cd /var/www/primeflow3pl

# Option 1: Upload files using SCP
# From your local machine:
scp -i "your-key.pem" -r /path/to/primeflow3pl/* ubuntu@your-ec2-public-ip:/var/www/primeflow3pl/

# Option 2: Clone from Git repository (if you have one)
git clone https://github.com/yourusername/primeflow3pl.git .

# Install dependencies
npm install

# Build the application
npm run build
```

## Step 5: Configure Nginx for Next.js

```bash
# Create Nginx site configuration
sudo nano /etc/nginx/sites-available/primeflow3pl
```

Add the following configuration:

```nginx
server {
    listen 80;
    server_name your-domain.com your-ec2-public-ip;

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
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;

        # Timeout settings
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }

    # Static file caching
    location /_next/static/ {
        alias /var/www/primeflow3pl/.next/static/;
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Static assets
    location /images/ {
        alias /var/www/primeflow3pl/public/images/;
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
```

```bash
# Enable the site
sudo ln -s /etc/nginx/sites-available/primeflow3pl /etc/nginx/sites-enabled/

# Remove default site
sudo rm /etc/nginx/sites-enabled/default

# Test Nginx configuration
sudo nginx -t

# Restart Nginx
sudo systemctl restart nginx
sudo systemctl enable nginx
```

## Step 6: Start Next.js Application with PM2

```bash
# Navigate to application directory
cd /var/www/primeflow3pl

# Start application with PM2 using ecosystem config
pm2 start ecosystem.config.js

# Save PM2 configuration
pm2 save

# Setup PM2 to start on boot
pm2 startup
# Follow the instructions to copy and paste the generated command
sudo env PATH=$PATH:/usr/bin /usr/lib/node_modules/pm2/bin/pm2 startup systemd -u ubuntu --hp /home/ubuntu
```

## Step 7: Configure Firewall

```bash
# Allow Nginx through firewall
sudo ufw allow 'Nginx Full'
sudo ufw allow ssh
sudo ufw enable
```

## Step 8: Test Deployment

1. **Access your application**
   - Open browser: `http://your-ec2-public-ip`
   - Or: `http://your-domain.com` (if you configured DNS)

2. **Check application status**
   ```bash
   pm2 status
   pm2 logs primeflow3pl
   ```

3. **Check Nginx status**
   ```bash
   sudo systemctl status nginx
   ```

## Step 9: Optional - SSL Certificate (HTTPS)

```bash
# Install Certbot
sudo apt install -y certbot python3-certbot-nginx

# Obtain SSL certificate
sudo certbot --nginx -d your-domain.com

# Test auto-renewal
sudo certbot renew --dry-run
```

## Monitoring and Maintenance

### PM2 Commands
```bash
# View running processes
pm2 status

# View logs
pm2 logs primeflow3pl

# Restart application
pm2 restart primeflow3pl

# Stop application
pm2 stop primeflow3pl

# Monitor application
pm2 monit
```

### Log Locations
- **Application logs**: `pm2 logs primeflow3pl`
- **Nginx access logs**: `/var/log/nginx/access.log`
- **Nginx error logs**: `/var/log/nginx/error.log`
- **Next.js build logs**: Check PM2 logs

### Update Workflow
```bash
# On your local machine - commit and push changes
git add .
git commit -m "Your changes"
git push origin main

# On EC2 - pull changes and rebuild
cd /var/www/primeflow3pl
git pull origin main
npm install
npm run build
pm2 restart primeflow3pl
```

## Troubleshooting

### Common Issues

1. **Application not accessible**
   - Check if PM2 is running: `pm2 status`
   - Check Nginx status: `sudo systemctl status nginx`
   - Check ports: `sudo netstat -tlnp | grep :80`

2. **Build errors**
   - Check Node.js version: `node --version` (should be 18+)
   - Clear Next.js cache: `rm -rf .next`
   - Rebuild: `npm run build`

3. **Memory issues**
   - Monitor memory: `pm2 monit`
   - Consider upgrading EC2 instance type
   - Adjust PM2 memory limits in ecosystem.config.js

4. **Nginx configuration errors**
   - Test configuration: `sudo nginx -t`
   - Check error logs: `sudo tail -f /var/log/nginx/error.log`

## Performance Optimization

1. **Enable Next.js production optimizations**
   - Already enabled with `npm run build`

2. **Configure Nginx caching**
   - Static files are cached for 1 year
   - Next.js static assets are cached separately

3. **Monitor performance**
   - Set up CloudWatch monitoring
   - Use PM2 monitoring
   - Consider CDN for static assets

## Security Recommendations

1. **Regular updates**: `sudo apt update && sudo apt upgrade -y`
2. **SSH security**: Use key-based authentication only
3. **Firewall**: Keep only necessary ports open
4. **Monitoring**: Set up CloudWatch alerts for CPU/memory usage
5. **Backups**: Regular application and database backups

## Cost Optimization

- Use t3.small for production (Next.js needs more memory than t3.micro)
- Monitor CloudWatch metrics
- Set up billing alerts
- Consider Reserved Instances for production

---

## Quick Deployment Script

For automated deployment, you can use the `deploy-nextjs.sh` script included in this repository.

```bash
# Make it executable
chmod +x deploy-nextjs.sh

# Run deployment
./deploy-nextjs.sh
```

This script automates most of the steps above. Make sure to update the configuration variables at the top of the script before running.
