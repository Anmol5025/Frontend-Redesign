# Local Development Setup Guide

## Quick Start

Follow these steps to get the Diltak.ai frontend running locally:

### 1. Prerequisites

Make sure you have the following installed:
- **Node.js 18.0+** (Download from [nodejs.org](https://nodejs.org/))
- **npm** or **yarn** package manager
- **Git** for version control

### 2. Clone and Setup

```bash
# Clone the repository
git clone https://github.com/Anmol5025/Frontend-Redesign.git
cd Frontend-Redesign

# Install dependencies
npm install
# or if you prefer yarn
yarn install
```

### 3. Development Server

```bash
# Start the development server
npm run dev
# or
yarn dev
```

The application will be available at **http://localhost:3000**

### 4. Test the Application

#### Demo Login Credentials:

**Organization Dashboard:**
- Email: `akgoel1412@gmail.com`
- Password: `11111111`

**Manager Dashboard:**
- Email: `sourav@gmail.com`
- Password: `11111111`

**Employee Dashboard:**
- Email: `krishna@gmail.com`
- Password: `11111111`

**New User Experience:**
- Email: `demo@user.com`
- Password: `11111111`
- Or create a new account via registration

## Project Structure

```
Frontend-Redesign/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout component
│   ├── page.tsx           # Home page
│   └── globals.css        # Import for main styles
├── components/            # React components
│   ├── ui/               # Shadcn/UI component library
│   ├── figma/            # Figma-specific components
│   ├── *Dashboard.tsx    # Role-specific dashboards
│   └── *.tsx            # Feature components
├── lib/                  # Utility functions
├── styles/              # Global CSS and design tokens
├── guidelines/          # Project documentation
├── public/             # Static assets
├── package.json        # Dependencies and scripts
├── tailwind.config.ts  # Tailwind configuration
├── tsconfig.json       # TypeScript configuration
└── next.config.js      # Next.js configuration
```

## Available Scripts

- `npm run dev` - Start development server (hot reload enabled)
- `npm run build` - Create optimized production build
- `npm run start` - Start production server
- `npm run lint` - Run ESLint for code quality

## Key Features to Test

### 🏠 Landing Page
- Modern hero section with medical AI imagery
- Features section highlighting HIPAA compliance
- Interactive FAQ section
- Professional contact forms
- Luxury glassmorphic design elements

### 🏢 Dashboard System
- **Organization**: Company-wide analytics and controls
- **Manager**: Team wellness insights and management
- **Employee**: Personal tracking and AI companion
- **New User**: Complete onboarding experience

### 🤖 AI Features
- Personal AI wellness companion chat
- Real-time mental health analytics
- Anxiety, depression, and stress evaluation
- Interactive wellness tracking

### 📱 Responsive Design
- Mobile-optimized layouts
- Tablet-friendly interfaces
- Desktop full-feature experience
- Touch-friendly interactions

## Development Tips

### Hot Reload
The development server includes hot reload - your changes will appear instantly in the browser.

### Browser DevTools
- Use React Developer Tools for component debugging
- Check mobile responsiveness with device simulation
- Monitor performance with Lighthouse

### Design System
- All design tokens are in `/styles/globals.css`
- Use existing Tailwind classes and luxury custom classes
- Follow the glassmorphic design patterns

### Component Development
- Create reusable components in `/components/`
- Use TypeScript for better development experience
- Follow the established naming conventions

## Troubleshooting

### Common Issues

**Port 3000 already in use:**
```bash
# Kill process on port 3000
npx kill-port 3000
# Or run on different port
npm run dev -- -p 3001
```

**Dependencies not installing:**
```bash
# Clear npm cache
npm cache clean --force
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

**TypeScript errors:**
```bash
# Check TypeScript configuration
npx tsc --noEmit
```

**Styling not loading:**
- Ensure Tailwind CSS is properly configured
- Check that CSS imports are correct
- Verify PostCSS configuration

### Performance Issues
- Check browser console for errors
- Monitor network tab for slow resources
- Use React Profiler for component performance

## Production Build

To test production build locally:

```bash
# Build for production
npm run build

# Start production server
npm run start
```

## Environment Variables

Create `.env.local` for environment-specific variables:

```env
# Example environment variables
NEXT_PUBLIC_API_URL=http://localhost:3000/api
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## Contributing

1. Create a feature branch from `main`
2. Make your changes following the design guidelines
3. Test thoroughly across different devices/browsers
4. Ensure TypeScript compilation passes
5. Submit a pull request with clear description

## Support

If you encounter issues:

1. Check the browser console for errors
2. Review the [Guidelines.md](guidelines/Guidelines.md) for design patterns
3. Ensure all dependencies are properly installed
4. Check that you're using Node.js 18.0+

For additional support, contact the development team or create an issue in the repository.

---

**Happy coding! 🚀**