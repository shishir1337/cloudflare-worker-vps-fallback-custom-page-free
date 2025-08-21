// Cloudflare Worker for automatic maintenance page when VPS is down
// This Worker checks if https://www.outnet.com.bd/ is reachable
// If not, it serves the maintenance page automatically

addEventListener('fetch', event => {
  event.respondWith(handleRequest(event));
});

async function handleRequest(event) {
  const request = event.request;
  const url = new URL(request.url);
  
  // Your VPS URL that we need to check
  const VPS_URL = 'https://www.outnet.com.bd';
  
  try {
    // Try to fetch from your VPS with a timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000); // 5 second timeout
    
    const vpsResponse = await fetch(VPS_URL, {
      method: 'GET',
      signal: controller.signal,
      headers: {
        'User-Agent': 'Cloudflare-Worker-Maintenance-Check/1.0'
      }
    });
    
    clearTimeout(timeoutId);
    
    // If VPS responds successfully, proxy the request to it
    if (vpsResponse.ok) {
      // Create a new request to the VPS with the original path
      const vpsRequestUrl = VPS_URL + url.pathname + url.search;
      
      const proxyResponse = await fetch(vpsRequestUrl, {
        method: request.method,
        headers: request.headers,
        body: request.method !== 'GET' && request.method !== 'HEAD' ? request.body : undefined
      });
      
      return proxyResponse;
    }
    
    // If VPS responds but with an error status, still serve maintenance page
    throw new Error('VPS returned error status');
    
  } catch (error) {
    // VPS is down or unreachable - serve maintenance page
    console.log('VPS is down, serving maintenance page:', error.message);
    
    // Get the maintenance page from static assets
    const maintenanceResponse = await getAssetFromKV(event, {
      mapRequestToAsset: req => new Request(new URL('/index.html', req.url).toString(), req)
    });
    
    // Add cache headers to prevent caching of maintenance page
    const response = new Response(maintenanceResponse.body, {
      status: 503, // Service Unavailable
      statusText: 'Service Temporarily Unavailable',
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache',
        'Expires': '0',
        'X-Maintenance-Mode': 'true'
      }
    });
    
    return response;
  }
}

// Helper function to get static assets (maintenance page)
async function getAssetFromKV(event, options = {}) {
  const request = event.request;
  const url = new URL(request.url);
  
  // Default to serving index.html for all routes
  const assetPath = options.mapRequestToAsset ? 
    options.mapRequestToAsset(request) : 
    new Request(new URL('/index.html', request.url).toString(), request);
  
  // For now, we'll return the maintenance page directly
  // In a real deployment, you'd use @cloudflare/kv-asset-handler
  const maintenanceHtml = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>OutNet - Under Maintenance</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #333;
        }

        .maintenance-container {
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(10px);
            border-radius: 20px;
            padding: 3rem;
            text-align: center;
            max-width: 600px;
            margin: 2rem;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
            border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .logo {
            font-size: 2.5rem;
            font-weight: bold;
            color: #667eea;
            margin-bottom: 1rem;
            text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
        }

        .maintenance-icon {
            font-size: 4rem;
            margin-bottom: 1.5rem;
            animation: pulse 2s infinite;
        }

        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.1); }
            100% { transform: scale(1); }
        }

        h1 {
            font-size: 2rem;
            color: #333;
            margin-bottom: 1rem;
            font-weight: 600;
        }

        .subtitle {
            font-size: 1.2rem;
            color: #666;
            margin-bottom: 2rem;
            line-height: 1.6;
        }

        .status {
            background: linear-gradient(45deg, #667eea, #764ba2);
            color: white;
            padding: 1rem 2rem;
            border-radius: 50px;
            display: inline-block;
            margin-bottom: 2rem;
            font-weight: 500;
            box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
        }

        .progress-bar {
            width: 100%;
            height: 8px;
            background: #e0e0e0;
            border-radius: 4px;
            margin-bottom: 2rem;
            overflow: hidden;
        }

        .progress-fill {
            height: 100%;
            background: linear-gradient(90deg, #667eea, #764ba2);
            border-radius: 4px;
            animation: progress 3s ease-in-out infinite;
        }

        @keyframes progress {
            0% { width: 0%; }
            50% { width: 70%; }
            100% { width: 100%; }
        }

        .info {
            background: #f8f9fa;
            padding: 1.5rem;
            border-radius: 10px;
            margin-bottom: 2rem;
            border-left: 4px solid #667eea;
        }

        .info h3 {
            color: #333;
            margin-bottom: 0.5rem;
            font-size: 1.1rem;
        }

        .info p {
            color: #666;
            line-height: 1.5;
        }

        .contact {
            margin-top: 2rem;
            padding-top: 2rem;
            border-top: 1px solid #e0e0e0;
        }

        .contact h3 {
            color: #333;
            margin-bottom: 1rem;
        }

        .contact-info {
            display: flex;
            justify-content: center;
            gap: 2rem;
            flex-wrap: wrap;
        }

        .contact-item {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            color: #667eea;
            text-decoration: none;
            font-weight: 500;
        }

        .contact-item:hover {
            color: #764ba2;
        }

        .footer {
            margin-top: 2rem;
            color: #999;
            font-size: 0.9rem;
        }

        @media (max-width: 768px) {
            .maintenance-container {
                padding: 2rem;
                margin: 1rem;
            }
            
            .logo {
                font-size: 2rem;
            }
            
            h1 {
                font-size: 1.5rem;
            }
            
            .contact-info {
                flex-direction: column;
                gap: 1rem;
            }
        }
    </style>
</head>
<body>
    <div class="maintenance-container">
        <div class="logo">OutNet</div>
        <div class="maintenance-icon">🔧</div>
        
        <h1>We're Making Things Better!</h1>
        <p class="subtitle">
            Our website is currently under maintenance to bring you an even better experience. 
            We're working hard to get everything back up and running smoothly.
        </p>
        
        <div class="status">Maintenance in Progress</div>
        
        <div class="progress-bar">
            <div class="progress-fill"></div>
        </div>
        
        <div class="info">
            <h3>What's happening?</h3>
            <p>
                We're performing essential updates and improvements to ensure our services run smoothly. 
                This maintenance is scheduled to provide you with better performance and enhanced features.
            </p>
        </div>
        
        <div class="info">
            <h3>Expected Duration</h3>
            <p>
                We expect to be back online shortly. Thank you for your patience and understanding 
                while we work to improve your experience.
            </p>
        </div>
        
        <div class="contact">
            <h3>Need immediate assistance?</h3>
            <div class="contact-info">
                <a href="mailto:support@outnet.com.bd" class="contact-item">
                    📧 support@outnet.com.bd
                </a>
                <a href="tel:+8801234567890" class="contact-item">
                    📞 +880 1234 567 890
                </a>
            </div>
        </div>
        
        <div class="footer">
            <p>© 2024 OutNet. All rights reserved.</p>
        </div>
    </div>

    <script>
        // Auto-refresh every 30 seconds to check if the site is back up
        setTimeout(() => {
            window.location.reload();
        }, 30000);
        
        // Add some interactive elements
        document.addEventListener('DOMContentLoaded', function() {
            const progressBar = document.querySelector('.progress-fill');
            const status = document.querySelector('.status');
            
            // Simulate progress updates
            let progress = 0;
            const interval = setInterval(() => {
                progress += Math.random() * 10;
                if (progress >= 100) {
                    progress = 100;
                    clearInterval(interval);
                    status.textContent = 'Almost Done!';
                }
                progressBar.style.width = Math.min(progress, 100) + '%';
            }, 2000);
        });
    </script>
</body>
</html>`;
  
  return new Response(maintenanceHtml, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8'
    }
  });
}
