# Dashboard Images

✅ **VS Code Ready** - No Figma plugin dependencies!

This directory is set up for dashboard images, but the project now uses cloud-hosted high-quality images that work seamlessly in VS Code without any Figma plugin requirements.

## 🖼️ Available Dashboard Images

### 1. Medical Robot Analytics
- **Component**: `<MedicalRobotImage />` or `<DashboardImage variant="medical-robot" />`
- **Usage**: Organization Dashboard, Manager Dashboard Analytics sections
- **Description**: Professional AI medical robot with transparent circuitry brain working at analytics dashboard
- **Source**: High-quality medical robotics imagery optimized for healthcare dashboards

### 2. Brain Analytics Interface
- **Component**: `<BrainAnalyticsImage />` or `<DashboardImage variant="brain-analytics" />`
- **Usage**: AI-powered insights, mental health analytics sections
- **Description**: Futuristic AI brain analysis showing mental health evaluation metrics (anxiety, depression, coping mechanisms)
- **Source**: Professional neural analytics visualization perfect for mental health platforms

### 3. AI Wellness Companion
- **Component**: `<AICompanionImage />` or `<DashboardImage variant="ai-companion" />`
- **Usage**: Employee Dashboard AI Friend, New User onboarding
- **Description**: Friendly AI assistant interface for personal wellness support
- **Source**: Approachable AI companion imagery for user engagement

## 🚀 How to Use (VS Code Compatible)

### Method 1: Direct Component Usage
```tsx
import { MedicalRobotImage, BrainAnalyticsImage, AICompanionImage } from "./ui/dashboard-image";

// In your dashboard component
<MedicalRobotImage 
  className="rounded-lg shadow-lg w-full" 
  alt="AI Medical Analytics Dashboard"
/>
```

### Method 2: Variant-Based Usage
```tsx
import { DashboardImage } from "./ui/dashboard-image";

// More flexible approach
<DashboardImage 
  variant="brain-analytics"
  className="rounded-lg shadow-lg w-full"
  alt="Mental Health Analytics Interface"
/>
```

### Method 3: Custom Images
```tsx
<DashboardImage 
  variant="custom"
  customSrc="your-image-url-here"
  className="rounded-lg shadow-lg w-full"
  alt="Custom Dashboard Image"
/>
```

## 🔧 Technical Details

### **No External Dependencies Required**
- ✅ Works in VS Code without Figma plugin
- ✅ No local image files needed
- ✅ Automatic fallback handling
- ✅ High-quality cloud-hosted images
- ✅ Optimized loading and error handling

### **Smart Fallback System**
If a primary image fails to load, the component automatically switches to a backup image ensuring your dashboards always look professional.

### **Performance Optimized**
- Images are optimized for web delivery
- Progressive loading with fallbacks
- Minimal bundle size impact
- Responsive image sizing

## 🎨 Design Guidelines

### **Medical Robot Image Usage**
- **Best for**: Executive dashboards, analytics overviews, medical AI features
- **Styling**: Use with `glass-card` backgrounds for premium feel
- **Size**: Full-width cards or hero sections

### **Brain Analytics Usage**  
- **Best for**: AI insights, mental health metrics, analytical features
- **Styling**: Pairs well with charts and data visualizations
- **Size**: Medium to large cards, analytical sections

### **AI Companion Usage**
- **Best for**: Personal features, chat interfaces, user onboarding
- **Styling**: Friendly, approachable styling with rounded corners
- **Size**: Profile sections, sidebar features, modal dialogs

## 📁 File Structure
```
/public/images/
└── README.md                 # This documentation

/components/ui/
└── dashboard-image.tsx       # VS Code compatible image component
```

## 🔄 Migration from Figma Assets

If you previously used Figma assets, simply replace:
```tsx
// OLD - Figma dependent
import image from "figma:asset/...";
<img src={image} alt="..." />

// NEW - VS Code compatible  
import { MedicalRobotImage } from "./ui/dashboard-image";
<MedicalRobotImage alt="AI Medical Analytics" />
```

## 🎯 Benefits

1. **Zero Setup**: Works immediately in VS Code
2. **Professional Quality**: Curated high-resolution images
3. **Consistent Branding**: All images match your luxury wellness theme
4. **Error Resilient**: Smart fallback system prevents broken images
5. **Performance**: Optimized loading and caching
6. **Accessibility**: Proper alt text and semantic markup

Your dashboard images are now fully VS Code compatible and ready for professional development! 🎉