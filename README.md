Minimalist Portfolio Website Design

Redesigned a sleek, responsive portfolio website showcasing my professional work and skills. Built with modern web technologies for optimal performance and user experience.

Features:

- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Smooth Scrolling Navigation**: Single page application with section based navigation
- **Dark Theme**: Clean black and white aesthetic with accent colors
- **Interactive Elements**: Hover effects, animations, and mobile friendly menus
- **Professional Sections**:
  - Hero/Home section with personal branding
  - About section with professional background
  - Skills showcase with categorized expertise
  - Projects portfolio with project highlights
  - Contact section with social links

Tech Stack:

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Icons**: Lucide React
- **TypeScript**: For type safety

Dependencies:

### Core Dependencies
- React & React DOM
- Tailwind CSS & related utilities
- Radix UI components (accordion, dialog, navigation, etc.)
- Lucide React icons
- Additional utilities: clsx, tailwind-merge, class-variance authority

### Development Dependencies
- Vite with React SWC plugin
- TypeScript types for React and Node

Getting Started:

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Minimalist_Portfolio_Website_Design
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## Project Structure

```
src/
├── App.tsx                 # Main application component
├── main.tsx               # Application entry point
├── index.css              # Global styles and Tailwind imports
├── components/
│   ├── SwissLogo.tsx      # Logo component
│   ├── figma/
│   │   └── ImageWithFallback.tsx
│   └── ui/                # shadcn/ui components
│       ├── accordion.tsx
│       ├── button.tsx
│       └── ... (other UI components)
├── styles/
│   └── globals.css        # Additional global styles
└── guidelines/
    └── Guidelines.md      # Design guidelines (if applicable)
```

## Customization

### Personal Information
Update the following in `src/App.tsx`:
- Name and title in the hero section
- Skills and categories
- Project listings
- Social media links
- Contact information

### Styling
- Colors: Modify Tailwind classes or update CSS custom properties
- Typography: Adjust font sizes and weights in component styles
- Layout: Modify grid layouts and spacing for different screen sizes

### Content
- Replace placeholder project data with actual projects
- Update about section content
- Add or modify skills categories

## Responsive Design

The website is fully responsive with:
- Mobile first approach
- Adaptive navigation (hamburger menu on mobile)
- Flexible grid layouts
- Optimized typography scaling
- Touch friendly interactions

## Deployment

This project can be deployed to any static hosting service:

1. Build the project:
   ```bash
   npm run build
   ```

2. Deploy the `dist/` folder to your hosting provider (Netlify, Vercel, GitHub Pages, etc.)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is private and proprietary.

## Author

**Omi Igoniwari**
- GitHub: [@OmiIam](https://github.com/OmiIam)
- LinkedIn: [Godson Igoniwari](https://www.linkedin.com/in/godson-igoniwari/)
- Email: [Contact information]

---

*Crafting exceptional digital experiences with precision, purpose, and a relentless focus on user centered design.*
