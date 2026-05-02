# Integration Guide: Adding to Your Existing Website

This guide explains how to integrate the AI Automation Landing Page into your existing FinanceBeef website as a service page.

## Integration Approaches

### Option 1: Standalone Page with Link (Easiest)

Deploy the landing page separately and link to it from your main site.

**Steps:**
1. Deploy this landing page to a subdomain:
   - `ai-automation.financebeef.com`
   - or `financebeef.com/ai-automation`

2. Update your main site's Services dropdown to include:
   ```html
   <a href="https://ai-automation.financebeef.com">
     AI Automation
   </a>
   ```

**Pros:**
- Independent deployment
- Different tech stack OK
- Easy to maintain separately
- Can have its own analytics

**Cons:**
- Separate hosting
- Different URL structure

---

### Option 2: Embed as Route in Existing Site

If your main site uses React Router or similar:

**1. Copy Components:**
Copy the entire `src/app/components/` folder to your main site:
```
your-main-site/
├── src/
│   ├── pages/
│   │   └── AIAutomation/          # ← New folder
│   │       ├── index.tsx           # ← Copy App.tsx here
│   │       └── components/         # ← Copy all components
│   │           ├── Navbar.tsx
│   │           ├── Hero.tsx
│   │           ├── SurveyForm.tsx
│   │           └── ...
```

**2. Update Your Router:**
```typescript
// In your main site's router configuration
import AIAutomationPage from './pages/AIAutomation'

// Add route
{
  path: '/services/ai-automation',
  element: <AIAutomationPage />
}
```

**3. Update Services Menu:**
```jsx
<nav>
  <Link to="/services/ai-automation">
    AI Automation
  </Link>
</nav>
```

**4. Copy Styles:**
Copy `src/styles/` to your project and import:
```typescript
import './styles/ai-automation.css'
```

---

### Option 3: iFrame Embed (Quick but Limited)

Embed the deployed landing page in an iframe:

```html
<!-- In your main site's service page -->
<div class="ai-automation-container">
  <iframe 
    src="https://ai-automation.financebeef.com" 
    style="width: 100%; min-height: 100vh; border: none;"
    title="AI Automation Services"
  />
</div>
```

**Pros:**
- Very quick to implement
- Completely isolated

**Cons:**
- SEO challenges
- Scrolling issues
- Performance overhead

---

### Option 4: Micro-Frontend Architecture

If your main site supports module federation or micro-frontends:

**Use Vite Module Federation:**
```bash
pnpm add -D @originjs/vite-plugin-federation
```

**vite.config.ts:**
```typescript
import federation from '@originjs/vite-plugin-federation'

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'ai-automation',
      filename: 'remoteEntry.js',
      exposes: {
        './App': './src/app/App.tsx',
      },
    })
  ]
})
```

---

## Recommended Approach for Your Site

Based on your screenshot showing a Services dropdown, I recommend:

### **Option 1: Subdomain Deployment**

**Setup:**

1. **Deploy this landing page to:**
   - Subdomain: `ai.financebeef.com` or `automation.financebeef.com`
   - Subdirectory: `financebeef.com/services/ai-automation`

2. **Update your main site's Services dropdown:**

```html
<!-- Add to your Services menu -->
<li class="service-item">
  <a href="https://ai.financebeef.com" class="service-link">
    <span class="icon">🤖</span>
    <div>
      <strong>AI Automation</strong>
      <p>Custom AI solutions for business automation</p>
    </div>
  </a>
</li>
```

3. **Keep branding consistent:**
   - The landing page already uses FinanceBeef colors (#E8B52A gold)
   - Update the logo in `Navbar.tsx` to match your main site
   - Ensure the footer links back to your main site

4. **Set up analytics:**
   - Add Google Analytics or your tracking tool
   - Track conversions from the survey form

---

## Navbar Integration

To make the navbar match your main site exactly:

**Update `src/app/components/Navbar.tsx`:**

```tsx
export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0A0A0A]/90 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo - Link back to main site */}
        <a href="https://financebeef.com" className="flex items-center gap-2">
          <img src="/logo.png" alt="FinanceBeef" className="h-8" />
          <span className="text-white" style={{ fontWeight: 800, fontSize: "1.2rem" }}>
            Finance<span style={{ color: "#E8B52A" }}>Beef</span>
          </span>
        </a>

        {/* Navigation matching your main site */}
        <div className="hidden md:flex items-center gap-8">
          <a href="https://financebeef.com" className="text-white/50 hover:text-white">
            Home
          </a>
          <a href="https://financebeef.com/services" className="text-white/50 hover:text-white">
            Services
          </a>
          <a href="#ai-integration" className="text-white">
            AI Automation
          </a>
          <a href="https://financebeef.com/about" className="text-white/50 hover:text-white">
            About Us
          </a>
        </div>

        <a
          href="#survey"
          className="px-5 py-2 rounded-sm text-[#0A0A0A] text-sm"
          style={{ fontWeight: 700, backgroundColor: "#E8B52A" }}
        >
          Take the Survey
        </a>
      </div>
    </nav>
  );
}
```

---

## DNS & Domain Setup

### For Subdomain (e.g., ai.financebeef.com):

1. **Add DNS Record:**
   ```
   Type: CNAME
   Name: ai
   Value: <your-hosting-provider>.vercel.app
   TTL: 3600
   ```

2. **In Vercel/Netlify:**
   - Go to Domain Settings
   - Add custom domain: `ai.financebeef.com`
   - Follow SSL certificate setup

### For Subdirectory (e.g., financebeef.com/ai-automation):

Configure your main site's reverse proxy or hosting to route requests:

**Nginx example:**
```nginx
location /ai-automation {
  proxy_pass https://your-ai-landing-page.vercel.app;
  proxy_set_header Host $host;
}
```

---

## Form Data Integration

Connect the survey form to your backend:

**Update `src/app/components/SurveyForm.tsx`:**

```typescript
const submit = async () => {
  if (!validateStep()) return;
  
  // Send to your backend
  try {
    const response = await fetch('https://api.financebeef.com/surveys', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        services: selectedServices,
        companySize,
        industry,
        urgency,
        name,
        email,
        company,
        timestamp: new Date().toISOString()
      })
    });
    
    if (response.ok) {
      setSubmitted(true);
    }
  } catch (error) {
    console.error('Submission failed:', error);
  }
};
```

---

## Next Steps

1. **Choose your integration approach** (I recommend Option 1: Subdomain)
2. **Deploy the landing page** to Vercel or Netlify
3. **Set up custom domain** (ai.financebeef.com)
4. **Update your main site's menu** to link to the new page
5. **Test the full user journey** from main site → AI Automation page → survey
6. **Set up analytics** to track conversions

Would you like me to help you implement any specific approach?
