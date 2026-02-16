# PrimeFlow3pl AWS EC2 Deployment Guide

## Overview
This guide will help you deploy your PrimeFlow3pl Node.js application to an AWS EC2 Ubuntu instance.

## Prerequisites
- AWS account with EC2 access
- Domain name (optional, but recommended)
- SSH client (PuTTY for Windows, Terminal for Mac/Linux)

## Step 1: Launch EC2 Instance

1. **Go to AWS EC2 Console**
   - Navigate to EC2 Dashboard
   - Click "Launch Instances"

2. **Configure Instance**
   - **Name**: PrimeFlow3pl-Server
   - **AMI**: Ubuntu Server 22.04 LTS
   - **Instance Type**: t3.micro (free tier eligible) or t3.small for better performance
   - **Key Pair**: Create or select an SSH key pair
   - **Security Group**: Configure with these rules:
     - SSH (Port 22): Your IP address
     - HTTP (Port 80): Anywhere (0.0.0.0/0)
     - HTTPS (Port 443): Anywhere (0.0.0.0/0)

3. **Storage**
   - Default 8GB is sufficient, but 20GB recommended for logs and future growth

4. **Launch Instance**

## Step 2: Connect to EC2 Instance

```bash
# Using SSH key
ssh -i "your-key.pem" ubuntu@your-ec2-public-ip

# Or using PuTTY on Windows
# Load your .pem key and connect to ubuntu@your-ec2-public-ip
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
npm install --production
```

## Step 5: Configure Nginx Reverse Proxy

```bash
# Create Nginx site configuration
sudo nano /etc/nginx/sites-available/primeflow3pl
```

Add the following configuration (copy from `nginx-config` file in this repo):

```nginx
server {
    listen 80;
    server_name your-domain.com your-ec2-public-ip;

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

## Step 6: Start Application with PM2

```bash
# Navigate to application directory
cd /var/www/primeflow3pl

# Start application with PM2
pm2 start server.js --name "primeflow3pl"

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
- **System logs**: `journalctl -u nginx`

### Backup Strategy
```bash
# Create backup script
sudo nano /home/ubuntu/backup.sh
```

Add backup commands and set up cron job for automated backups.

## Troubleshooting

### Common Issues

1. **Application not accessible**
   - Check if PM2 is running: `pm2 status`
   - Check Nginx status: `sudo systemctl status nginx`
   - Check ports: `sudo netstat -tlnp | grep :80`

2. **Permission errors**
   - Ensure correct file ownership: `sudo chown -R ubuntu:ubuntu /var/www/primeflow3pl`

3. **Nginx configuration errors**
   - Test configuration: `sudo nginx -t`
   - Check error logs: `sudo tail -f /var/log/nginx/error.log`

## Security Recommendations

1. **Regular updates**: `sudo apt update && sudo apt upgrade -y`
2. **SSH security**: Use key-based authentication only
3. **Firewall**: Keep only necessary ports open
4. **Monitoring**: Set up CloudWatch alerts for CPU/memory usage
5. **Backups**: Regular application and database backups

## Domain Configuration (Optional)

1. **Point your domain to EC2**
   - Go to your domain registrar
   - Create A record pointing to your EC2 public IP
   - Create CNAME record for www (optional)

2. **Update Nginx configuration**
   - Replace `your-ec2-public-ip` with your actual domain name

## Cost Optimization

- Use t3.micro for development/testing (free tier)
- Monitor CloudWatch metrics
- Set up billing alerts
- Consider Reserved Instances for production

---

## Quick Deployment Script

For automated deployment, you can use the `deploy.sh` script included in this repository.

```bash
# Make it executable
chmod +x deploy.sh

# Run deployment
./deploy.sh
```

This script automates most of the steps above. Make sure to update the configuration variables at the top of the script before running. Thank You.



