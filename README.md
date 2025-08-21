# Doubt Solver - Educational Platform

A modern, dark-themed educational platform for students to ask and solve academic doubts with gamification features.

## 🚀 Quick Start

### Option 1: Using a Local Web Server (Recommended)

1. **Using Python:**
   ```bash
   python -m http.server 8000
   ```

2. **Using Node.js:**
   ```bash
   npx serve . -p 8000
   ```

3. **Using PHP:**
   ```bash
   php -S localhost:8000
   ```

4. **Open your browser and navigate to:**
   ```
   http://localhost:8000/main.html
   ```

### Option 2: Direct File Access

1. Simply double-click on `main.html` to open it in your default browser
2. Note: Some features may not work properly due to CORS restrictions

## 🔐 Demo Login

- **Username:** Any username (e.g., "student", "admin", "test")
- **Password:** Any password (e.g., "password", "123456")
- The app uses mock authentication for demonstration purposes

## 📁 Project Structure

```
doubt-solver/
├── main.html                 # Main HTML file (entry point)
├── styles/
│   └── main.css             # All CSS styles and animations
├── data/
│   └── sampleData.js        # Sample data for the application
├── components/
│   ├── App.js               # Main application component
│   ├── Navigation.js        # Navigation bar component
│   ├── Dashboard.js         # Dashboard with doubts feed
│   ├── DoubtDetail.js       # Individual doubt detail view
│   ├── AskDoubt.js          # Form to ask new doubts
│   ├── SolveDoubt.js        # Interface to solve doubts
│   ├── Leaderboard.js       # User rankings and statistics
│   ├── Profile.js           # User profile management
│   ├── MyDoubtDetail.js     # Edit user's own doubts/solutions
│   ├── Settings.js          # Application settings
│   └── Login.js             # Authentication component
└── README.md                # This file
```

## ✨ Features

### Core Functionality
- **Ask Doubts**: Students can post academic questions across multiple subjects
- **Solve Doubts**: Community-driven answers and solutions
- **Gamification**: Points, rankings, and achievement system
- **User Profiles**: Personal dashboards with statistics
- **Real-time Search**: Filter doubts by subject, tags, or keywords

### UI/UX Features
- **Dark Theme**: Modern glassmorphism design with neon accents
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Smooth Animations**: CSS animations with staggered delays
- **Interactive Elements**: Hover effects, glowing buttons, and transitions
- **Accessibility**: Proper contrast ratios and keyboard navigation

### Technical Features
- **Modular Architecture**: Separated into reusable components
- **React Hooks**: Modern React patterns with useState and useEffect
- **No Build Process**: Uses Babel standalone for JSX transformation
- **CDN Dependencies**: All external libraries loaded via CDN

## 🎯 How to Use

### For Students
1. **Login** with any username/password
2. **Dashboard**: View recent doubts and community activity
3. **Ask Doubt**: Select a subject and post your question
4. **Browse Solutions**: Search and filter existing doubts
5. **Track Progress**: Monitor your points and ranking

### For Solvers
1. **Solve Doubts**: Browse available questions to answer
2. **Earn Points**: Get rewarded for helpful solutions
3. **Build Reputation**: Climb the leaderboard rankings
4. **Manage Profile**: Track your contributions and achievements

## 🎨 Customization

### Styling
- Modify `styles/main.css` to change colors, animations, or layout
- Neon color classes: `.neon-blue`, `.neon-green`, `.neon-yellow`, `.neon-purple`
- Animation classes: `.fade-in`, `.slide-up`, `.hover-glow`, `.pulse-glow`

### Data
- Update `data/sampleData.js` to modify sample content
- Add new subjects, doubts, users, or notifications

### Components
- Each component is self-contained in the `components/` folder
- Add new features by creating additional component files
- Import new components in `main.html`

## 🛠️ Development

### Adding New Components
1. Create a new `.js` file in the `components/` folder
2. Write your React component using JSX
3. Add the script tag to `main.html`
4. Import and use in the appropriate parent component

### Modifying Existing Components
- Each component handles its own state and logic
- Props are passed down from parent components
- Use the existing design patterns for consistency

## 🔧 Technologies Used

- **React 18** - Frontend library
- **Tailwind CSS** - Utility-first CSS framework
- **Font Awesome** - Icons
- **Google Fonts** - Typography
- **Babel Standalone** - JSX transformation
- **Modern CSS** - Glassmorphism effects and animations

## 📱 Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

## 🤝 Contributing

1. Fork the project
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.

---

**Built with ❤️ using React, Tailwind CSS, and modern web technologies**