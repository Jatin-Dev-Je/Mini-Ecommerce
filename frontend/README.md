# 🛍️ My Mini E-Commerce Store

Hey there! 👋 Welcome to my personal e-commerce project. I built this from scratch to practice modern React development and create something that actually feels like shopping online.

## What I Created

This isn't just another todo app - it's a fully functional online store where you can:

- Browse through products with real-time search and filtering
- Add items to your cart (it remembers everything even when you close the browser!)
- Go through a complete checkout experience with form validation
- Switch between dark and light themes
- Enjoy smooth animations and responsive design on any device

I used the [Fake Store API](https://fakestoreapi.com/) for product data, but the shopping experience feels completely real.

## Why I Built This

I wanted to challenge myself with a project that covers all aspects of modern web development:
- Complex state management
- Real-world user interactions
- Performance optimization
- Accessibility best practices
- Clean, maintainable code

## Technology Choices (And Why)

I picked each tool carefully based on what I wanted to learn and achieve:

**Core Framework:**
- **React 18** - I love the hooks ecosystem and wanted to use the latest features
- **TypeScript** - Makes development so much faster with autocomplete and catches bugs before they happen
- **Vite** - Lightning-fast development server that makes coding enjoyable

**State & Data:**
- **Redux Toolkit** - Perfect for complex state like cart items and cached product data
- **Axios** - I prefer it over fetch for better error handling and request interceptors

**Quality & Testing:**
- **Vitest** - Modern testing that's fast and easy to configure
- **ESLint + Prettier** - Keeps my code consistent and catches issues early

## How I Organized Everything

I structured the project to be maintainable and easy to navigate:

```
src/
├── components/
│   ├── common/         # Reusable components (Button, FormField, etc.)
│   └── layout/         # Navigation, footer
├── pages/              # Main app screens
├── store/              # Redux state management
│   ├── slices/         # Feature-specific state
│   └── selectors.ts    # Computed state logic
├── services/           # API calls
├── hooks/              # Custom React hooks
├── utils/              # Helper functions
└── styles/             # Global CSS and design tokens
```

## Features I'm Proud Of

**🎯 Smart Caching System**
- Products are cached for 5 minutes to avoid unnecessary API calls
- Shopping cart persists in localStorage - you'll never lose your items
- Graceful fallbacks when storage isn't available

**♿ Accessibility First**
- Proper keyboard navigation throughout
- Screen reader friendly with ARIA labels
- Focus management and semantic HTML

**⚡ Performance Optimized**
- Code splitting for faster initial loads
- Skeleton screens instead of boring spinners
- Optimized bundle sizes with tree shaking

**🎨 Thoughtful UI/UX**
- Smooth theme switching between light and dark modes
- Responsive design that works great on mobile
- Loading states that keep users informed
- Error handling with retry options

## Getting Started

Want to run this locally? Here's what you need:

```bash
# Clone and install
npm install

# Start development server
npm run dev

# Open http://localhost:5173 and start shopping!
```

## Available Scripts

```bash
npm run dev        # Development server
npm run build      # Production build
npm run preview    # Preview production build
npm test           # Run all tests
npm run lint       # Check code quality
npm run format     # Format code with Prettier
```

## Testing Strategy

I wrote tests for the parts that matter most:
- **Unit tests** for Redux reducers and selectors (pure functions)
- **Component tests** for critical user interactions
- **Smoke tests** to ensure everything wires together correctly

Run the tests with `npm test` - they should all pass!

## What I Learned

Building this taught me a lot about:
- Managing complex application state with Redux Toolkit
- Creating reusable UI components with proper TypeScript
- Implementing accessibility features from the ground up
- Performance optimization techniques
- Testing strategies for React applications

## Architecture Decisions

**State Management:** I chose Redux Toolkit over Context API because the cart and product data needed to be shared across many components, and RTK makes state updates predictable and debuggable.

**Caching Strategy:** I implemented a two-layer cache (Redux + localStorage) to balance performance with data freshness. Products cache for 5 minutes, cart persists until checkout.

**Component Design:** I built reusable components like `Button` and `FormField` to maintain consistency and reduce code duplication.

## Future Improvements

I have some ideas for making this even better:
- [ ] Add product reviews and ratings
- [ ] Implement user accounts and order history
- [ ] Add product image zoom and gallery
- [ ] Include payment integration (Stripe)
- [ ] Add product recommendations
- [ ] Implement wishlist functionality

## Deployment Ready

This project is ready to deploy anywhere:

**Quick Deploy:**
```bash
npm run build
# Upload the dist/ folder to Netlify, Vercel, or any static host
```

The build is optimized and includes everything needed for production.

## Contributing

Found a bug or have an idea? I'd love to hear from you! Feel free to:
- Open an issue
- Submit a pull request
- Suggest improvements

## What Makes This Special

This isn't just code - it's a complete shopping experience that I'm genuinely proud of. Every interaction has been thoughtfully designed, every component is reusable, and every line of code follows best practices.

I hope you enjoy exploring it as much as I enjoyed building it! 🚀

---

*Built with ❤️ and lots of coffee by me*