# 🛍️ Mini E-Commerce Store

A modern, full-stack e-commerce application built with React 18, TypeScript, and Redux Toolkit.

## Project Structure

```
Mini-Ecommerce/
└── frontend/           # React TypeScript frontend application
    ├── src/
    │   ├── components/ # Reusable UI components
    │   ├── pages/      # Application pages/screens
    │   ├── store/      # Redux state management
    │   ├── services/   # API services
    │   ├── hooks/      # Custom React hooks
    │   ├── utils/      # Helper functions and constants
    │   └── styles/     # Global styles and design tokens
    ├── public/         # Static assets
    └── tests/          # Test files
```

## Quick Start

Navigate to the frontend directory and install dependencies:

```powershell
cd frontend
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view the application.

## Features

✨ **Complete Shopping Experience**
- Product catalog with search and filtering
- Shopping cart with persistence
- Checkout flow with form validation
- Responsive design for all devices

🎨 **Modern UI/UX**
- Dark/light theme toggle
- Smooth animations and transitions
- Mobile-first responsive design
- Accessibility-optimized components

⚡ **Performance Optimized**
- Code splitting and lazy loading
- Optimized bundle sizes
- Efficient state management
- Smart caching strategies

## Technology Stack

- **Frontend:** React 18, TypeScript, Vite
- **State Management:** Redux Toolkit
- **Styling:** CSS Modules with design tokens
- **Testing:** Vitest + React Testing Library
- **Build Tool:** Vite
- **Code Quality:** ESLint, Prettier

## Available Scripts

```powershell
npm run dev        # Start development server
npm run build      # Build for production
npm run preview    # Preview production build
npm test           # Run test suite
npm run lint       # Lint code
npm run format     # Format code
```

## Deployment

The application is production-ready and can be deployed to any static hosting service:

1. Build the application: `npm run build`
2. Deploy the `dist/` folder to your hosting service
3. Configure your hosting for SPA routing

**Recommended hosts:** Vercel, Netlify, GitHub Pages

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests: `npm test`
5. Submit a pull request

## License

MIT License - feel free to use this project for learning and development.

---

**Built with ❤️ and modern web technologies**