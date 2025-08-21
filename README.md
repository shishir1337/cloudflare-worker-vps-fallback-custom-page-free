# 🛠️ Cloudflare Workers Maintenance Page System

A robust, automatic maintenance page system built with Cloudflare Workers that automatically detects when your VPS/server goes down and serves a beautiful maintenance page instead of showing an error.

## 🌟 Features

- **🔄 Automatic Detection**: Automatically detects when your VPS is unreachable
- **⚡ Instant Response**: Serves maintenance page within 5 seconds of VPS downtime
- **🎨 Beautiful Design**: Modern, responsive maintenance page with animations
- **📱 Mobile Friendly**: Fully responsive design that works on all devices
- **🔄 Auto-Refresh**: Automatically checks if the site is back up every 30 seconds
- **🚀 Zero Downtime**: Seamless fallback to maintenance page
- **💾 No Caching**: Ensures fresh content with proper cache headers
- **📊 Status Monitoring**: Real-time progress indicators and status updates

## 🎯 Use Cases

### Primary Use Case
- **VPS/Server Downtime**: When your main server goes down, automatically show a professional maintenance page
- **Scheduled Maintenance**: Perfect for planned maintenance windows
- **Server Overload**: When your server is overwhelmed and can't respond
- **Network Issues**: When there are connectivity problems to your server

### Business Benefits
- **Professional Image**: Maintains your brand reputation during downtime
- **User Communication**: Keeps users informed about the situation
- **Contact Information**: Provides alternative ways for users to reach you
- **SEO Protection**: Prevents search engines from indexing error pages

## 🏗️ Architecture

```
User Request → Cloudflare Worker → Check VPS Status
                                    ↓
                              VPS UP? → Serve Real Website
                                    ↓
                              VPS DOWN? → Serve Maintenance Page
```

## 🚀 Quick Start

### Prerequisites
- Cloudflare account
- Domain managed by Cloudflare
- Node.js and pnpm installed
- Your website hosted on a VPS/server

### 1. Install Dependencies
```bash
# Install Wrangler globally
pnpm install -g wrangler

# Login to Cloudflare
wrangler login
```

### 2. Clone and Setup
```bash
# Clone this repository
git clone <your-repo-url>
cd maintenance-worker

# Install dependencies
pnpm install
```

### 3. Configure Your Domain
Edit `src/index.js` and update the VPS URL:
```javascript
const VPS_URL = 'https://your-domain.com'; // Change this to your domain
```

### 4. Deploy
```bash
# Deploy to Cloudflare Workers
wrangler deploy
```

### 5. Setup Domain Routing
1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com)
2. Navigate to **Workers & Pages**
3. Click on your `maintenance-worker`
4. Click **"Add route"**
5. Enter: `your-domain.com/*`
6. Click **"Add route"**

### 6. Configure DNS
1. Go to **DNS** section in Cloudflare Dashboard
2. Add/update A record pointing to your VPS IP
3. Enable proxy (orange cloud icon) for the A record

## 📁 Project Structure

```
maintenance-worker/
├── src/
│   └── index.js              # Main Worker script
├── public/
│   └── index.html            # Static maintenance page (backup)
├── wrangler.jsonc            # Wrangler configuration
├── package.json              # Dependencies
├── test-maintenance.js       # Testing script
└── README.md                 # This file
```

## ⚙️ Configuration

### Worker Configuration (`wrangler.jsonc`)
```json
{
  "name": "maintenance-worker",
  "main": "src/index.js",
  "compatibility_date": "2025-08-21",
  "observability": {
    "enabled": true
  }
}
```

### Customization Options

#### 1. VPS URL
Edit `src/index.js`:
```javascript
const VPS_URL = 'https://your-domain.com'; // Your VPS URL
```

#### 2. Timeout Settings
```javascript
const timeoutId = setTimeout(() => controller.abort(), 5000); // 5 second timeout
```

#### 3. Auto-refresh Interval
Edit the maintenance page HTML:
```javascript
setTimeout(() => {
    window.location.reload();
}, 30000); // 30 seconds
```

## 🎨 Customizing the Maintenance Page

### Branding
- Update the logo text in the HTML
- Change colors in the CSS variables
- Modify contact information

### Content
- Update the main heading and description
- Modify contact details
- Change the progress bar behavior

### Styling
The maintenance page uses CSS custom properties for easy theming:
```css
:root {
  --primary-color: #667eea;
  --secondary-color: #764ba2;
  --text-color: #333;
  --background-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

## 🧪 Testing

### Test the Worker
```bash
# Run the test script
node test-maintenance.js
```

### Manual Testing
1. **Test Worker Directly**: Visit `https://your-worker-name.your-subdomain.workers.dev`
2. **Test Domain**: Visit `https://your-domain.com`
3. **Test VPS Down**: Temporarily stop your VPS and test again

### Expected Behavior
- **VPS UP**: Shows your real website
- **VPS DOWN**: Shows the maintenance page with 503 status

## 📊 Monitoring

### Worker Logs
```bash
# View real-time logs
wrangler tail maintenance-worker
```

### Status Headers
The maintenance page includes these headers:
- `X-Maintenance-Mode: true`
- `Cache-Control: no-cache, no-store, must-revalidate`
- `Status: 503 Service Unavailable`

## 🔧 Troubleshooting

### Common Issues

#### 1. "This site can't be reached"
- **Cause**: Domain routing not set up
- **Solution**: Add Worker route in Cloudflare Dashboard

#### 2. Worker not detecting VPS downtime
- **Cause**: Incorrect VPS URL
- **Solution**: Update `VPS_URL` in `src/index.js`

#### 3. Maintenance page not showing
- **Cause**: Assets configuration conflict
- **Solution**: Ensure assets are commented out in `wrangler.jsonc`

#### 4. Domain not working
- **Cause**: DNS not configured properly
- **Solution**: Enable Cloudflare proxy on DNS A record

### Debug Mode
Enable debug logging by uncommenting console.log statements in `src/index.js`:
```javascript
console.log('VPS is down, serving maintenance page:', error.message);
```

## 🔒 Security Considerations

- **HTTPS Only**: All traffic is served over HTTPS
- **No Sensitive Data**: Maintenance page doesn't expose server information
- **Rate Limiting**: Cloudflare provides built-in DDoS protection
- **Headers**: Proper security headers are set

## 📈 Performance

- **Response Time**: < 5 seconds for VPS detection
- **Page Load**: < 2 seconds for maintenance page
- **Global CDN**: Cloudflare's global network ensures fast loading
- **Caching**: Proper cache headers prevent stale content

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [Cloudflare Workers](https://workers.cloudflare.com/)
- Deployed using [Wrangler](https://developers.cloudflare.com/workers/wrangler/)
- Inspired by the need for reliable maintenance pages

## 📞 Support

If you need help or have questions:
- Create an issue in this repository
- Contact: support@your-domain.com
- Documentation: [Cloudflare Workers Docs](https://developers.cloudflare.com/workers/)

---

**Made with ❤️ for reliable web services**
