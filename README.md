# George Peroudis - Developer Portfolio

A modern, performant, and responsive developer portfolio built with React + Vite, showcasing projects, skills, and professional experience.

## ✨ Features

- **Modern Design**: Clean, professional design with gradient accents and smooth animations
- **Fully Responsive**: Mobile-first approach that works seamlessly on all devices
- **Fast Performance**: Optimized bundle size (~65KB gzipped) loads in under 3 seconds
- **Smooth Navigation**: Single-page application with smooth scroll navigation
- **Accessibility**: Semantic HTML and ARIA labels for better accessibility
- **SEO Optimized**: Meta tags and semantic structure for search engines

## 🎨 Sections

- **Hero**: Eye-catching introduction with CTA buttons
- **About**: Professional background and approach
- **Skills**: Comprehensive skill set displayed in card format
- **Projects**: Featured projects with descriptions and tech stacks
- **Contact**: Multiple ways to connect and collaborate

## 🚀 Quick Start

### Prerequisites

Before running the project, make sure you have:
- **Node.js** (version 16 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**

### Installation & Running

1. **Install dependencies** (Required first time or after pulling new changes):
```bash
npm install
```

2. **Start development server**:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Troubleshooting

**Error: "vite: not found"** or **"Cannot find module"**
- Solution: Run `npm install` first to install all dependencies

**Port already in use**
- Solution: The dev server will automatically try the next available port

**Build fails**
- Solution: Delete `node_modules` and `package-lock.json`, then run `npm install` again

### Build for Production

```bash
# Build optimized production bundle
npm run build

# Preview production build
npm run preview
```

### Linting

```bash
# Run ESLint
npm run lint
```

## 🛠️ Technologies

- **React 19** - UI library
- **Vite 7** - Build tool and dev server
- **CSS3** - Modern styling with CSS Grid, Flexbox, and animations
- **ESLint** - Code quality and consistency

## 📦 Performance

- **Bundle Size**: ~65KB gzipped (CSS + JS)
- **Load Time**: < 3 seconds on standard connections
- **Code Splitting**: React vendor code split for better caching
- **Minification**: esbuild for fast, efficient minification

## 🎯 Modern Frontend Practices

- Component-based architecture
- Responsive design (mobile-first)
- Smooth animations and transitions
- Optimized asset loading
- Clean, maintainable code structure
- Semantic HTML for accessibility

## 📝 Customization

To customize the portfolio for your own use:

1. Update personal information in `src/App.jsx`
2. Modify color scheme in `src/index.css` (CSS variables)
3. Replace project data in the `projects` array
4. Update skills in the `skills` array
5. Change meta tags in `index.html`

## 📄 License

This project is open source and available for personal use.
