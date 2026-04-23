# Gopal Mahajan - Portfolio Website

A stunning, ultra-premium personal portfolio website built with React.js, featuring modern animations, glassmorphism design, and smooth interactions.

## 🎨 Features

- **Modern Dark Theme** - Sophisticated dark design with gradient accents
- **Glassmorphism** - Beautiful glass effect with blur and transparency
- **Smooth Animations** - Framer Motion animations and micro-interactions
- **Particle Background** - Animated particle system with connection lines
- **Responsive Design** - Fully responsive across all devices
- **Scroll Progress** - Visual progress indicator at the top
- **Custom Cursor** - Interactive cursor with glow effects
- **Back-to-Top Button** - Smooth scroll to top functionality
- **Typing Animation** - Dynamic role display with typing effect
- **Interactive Forms** - Glassmorphism contact form with focus effects
- **Performance Optimized** - Fast loading and smooth scrolling

## 🛠️ Tech Stack

- **React.js** - Frontend framework
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Icon library
- **JavaScript (ES6+)** - Modern JavaScript

## 📋 Project Structure

```
portfolio/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.js
│   │   ├── Hero.js
│   │   ├── About.js
│   │   ├── Skills.js
│   │   ├── Projects.js
│   │   ├── Contact.js
│   │   ├── Footer.js
│   │   ├── ScrollProgress.js
│   │   ├── BackToTop.js
│   │   ├── CustomCursor.js
│   │   └── ParticleBackground.js
│   ├── hooks/
│   │   └── useInView.js
│   ├── App.js
│   ├── index.js
│   └── index.css
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── .gitignore
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   - Navigate to `http://localhost:3000`
   - The page will reload when you make changes

## 📦 Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

## 🎯 Sections

### Navbar
- Sticky navigation with glass effect
- Smooth scroll navigation
- Active section highlighting
- Mobile-responsive menu

### Hero Section
- Full-screen hero with animated background
- Typing animation for dynamic roles
- Call-to-action buttons with glow effects
- Social media icons
- Scroll indicator animation

### About Section
- Split layout with image and text
- Fade/slide animations on scroll
- Statistics cards (Experience, Projects, Clients)
- Personal introduction

### Skills Section
- Interactive skill cards with hover effects
- Animated progress bars
- Organized by categories (Frontend, Design, Tools)
- Proficiency levels

### Projects Section
- Premium grid layout
- Image/icon display
- Tech stack tags
- GitHub and Live Demo buttons
- Hover scale and gradient effects

### Contact Section
- Glassmorphism contact form
- Form fields with focus animations
- Contact information display
- Social media links
- Email and phone contact

### Footer
- Gradient accent divider
- Quick links
- Social links with animations
- Copyright information

## 🎬 Animations & Interactions

- **Framer Motion** - Smooth component animations
- **Scroll Animations** - Fade, slide, and zoom on scroll
- **Hover Effects** - Interactive button and card hover states
- **Particle System** - Animated background particles with connections
- **Custom Cursor** - Following cursor with glow effect
- **Micro-interactions** - Buttons, forms, and UI elements

## 🌐 Deployment

### Deploy to Vercel (Recommended)
1. Push your code to GitHub
2. Import the repository in Vercel
3. Deploy automatically

### Deploy to Netlify
1. Build the project: `npm run build`
2. Drag and drop the `build/` folder to Netlify
3. Your site is live!

### Deploy to GitHub Pages
```bash
npm install --save-dev gh-pages
```
Update `package.json`:
```json
"homepage": "https://yourusername.github.io/portfolio",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}
```
Then run: `npm run deploy`

## 🎨 Customization

### Update Your Information
Edit the following components to add your information:
- `Hero.js` - Your name, roles, and social links
- `About.js` - Your bio and statistics
- `Skills.js` - Your skills and proficiency levels
- `Projects.js` - Your projects with details
- `Contact.js` - Your contact information
- `Footer.js` - Footer information

### Change Colors
Edit `tailwind.config.js` to customize:
- Gradient colors
- Purple and blue theme colors
- Shadow and glow effects

### Add Your Projects
In `Projects.js`, update the `projects` array with your actual projects:
```javascript
{
  title: 'Your Project',
  description: 'Project description',
  image: '🎨',
  tech: ['React', 'Tailwind', 'etc.'],
  github: 'https://github.com/...',
  live: 'https://...',
}
```

## 📱 Responsive Design

- **Mobile** - Optimized for phones (320px+)
- **Tablet** - Great on tablets (768px+)
- **Desktop** - Full experience on desktops (1024px+)

## ⚡ Performance

- Fast loading times
- Optimized animations
- Lazy loading for heavy content
- Smooth scrolling
- Clean, efficient code

## 🔧 Available Scripts

### Development
```bash
npm start
```
Runs the app in development mode.

### Build
```bash
npm run build
```
Builds the app for production.

### Test
```bash
npm test
```
Launches the test runner.

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Feel free to fork this project and submit pull requests.

## 📞 Support

If you have any questions or need help, feel free to open an issue or reach out:
- Email: hello@gopal.dev
- GitHub: @gopalmahajan
- LinkedIn: /in/gopalmahajan

## 🙏 Acknowledgments

- Framer Motion for amazing animations
- Tailwind CSS for utility styling
- Lucide React for beautiful icons
- The React community for inspiration

---

**Made with ❤️ by Gopal Mahajan**
