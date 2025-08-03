# Kali Linux Terminal Portfolio

A cyberpunk-themed portfolio website designed to mimic the Kali Linux terminal interface. This interactive terminal portfolio showcases skills, projects, and contact information in an engaging, hacker-inspired format.

## Features

### 🖥️ Authentic Terminal Experience

- **Kali Linux Theme**: Accurate color scheme and styling
- **Interactive Command Line**: Real terminal-like input with command history
- **Terminal Window**: Complete with close/minimize/maximize buttons
- **Blinking Cursor**: Authentic terminal cursor animation
- **Scrolling**: Smooth terminal-style scrolling

### 🎮 Interactive Commands

- `help` - Display all available commands
- `about` - Show personal information with ASCII art
- `skills` - Display technical skills and expertise
- `projects` - List portfolio projects
- `contact` - Show contact information
- `clear` - Clear terminal screen
- `history` - Show command history
- `whoami` - Display current user info
- `ls` - List available sections
- `pwd` - Show current directory
- `neofetch` - Display system information (Kali-themed)
- `sudo` - Execute commands with elevated privileges
- `cat [file]` - Display file contents
- `echo [text]` - Display text
- `date` - Show current date and time
- `uname` - Show system information
- `exit` - Close terminal

### 🔧 Advanced Features

- **Command History**: Navigate with arrow keys (↑/↓)
- **Tab Completion**: Auto-complete commands
- **Keyboard Shortcuts**: Ctrl+L to clear screen
- **Auto-focus**: Click anywhere to focus input
- **Responsive Design**: Mobile-friendly terminal
- **Matrix Rain Effect**: Optional background animation (commented out)
- **Easter Eggs**: Hidden Konami code activation

### 🎨 Visual Elements

- **ASCII Art**: Custom portfolio logo
- **Color-coded Output**: Different colors for different content types
- **Glowing Effects**: Subtle neon glow on text and elements
- **Kali Color Scheme**:
  - Green (#00ff00) for output
  - Red (#ff6b6b) for prompts
  - Blue (#74c0fc) for commands
  - Cyan (#00d4aa) for special elements

## File Structure

```
terminal portfolio/
├── index.html          # Main HTML structure
├── style.css          # Kali Linux terminal styling
├── script.js          # Interactive terminal functionality
└── README.md          # This documentation file
```

## Customization

### Personal Information

Edit the hidden content sections in `index.html`:

1. **About Section**: Update name, role, location, email
2. **Skills Section**: Modify programming languages, frameworks, tools
3. **Projects Section**: Add your actual projects with descriptions
4. **Contact Section**: Update contact methods and links

### Styling

Modify `style.css` to customize:

- Color scheme (change CSS variables)
- Font family (currently using JetBrains Mono)
- Terminal size and spacing
- Animation effects

### Commands

Add new commands in `script.js`:

```javascript
// Add to the commands object in TerminalPortfolio constructor
this.commands['newcommand'] = this.newCommandFunction.bind(this);

// Add the command function
newCommandFunction(args) {
    this.addOutput("Your command output here");
}
```

## Browser Compatibility

- Chrome/Chromium (recommended)
- Firefox
- Safari
- Edge

## Mobile Support

The terminal is fully responsive and includes:

- Touch-friendly input
- Optimized font sizes
- Horizontal scrolling for ASCII art
- Mobile-specific breakpoints

## Optional Enhancements

### Matrix Rain Effect

Uncomment the line in `script.js` to enable the matrix rain background:

```javascript
// new MatrixRain(); // Remove the // to enable
```

### Additional Commands

You can easily add more Linux commands like:

- `ps` - Show running processes
- `top` - Show system monitor
- `grep` - Search through content
- `find` - Find files/commands
- `man` - Show manual pages

## Performance

- Lightweight (~50KB total)
- No external dependencies except Google Fonts
- Smooth animations with CSS transforms
- Efficient DOM manipulation

## Security Features Theme

The portfolio embraces cybersecurity themes:

- Kali Linux styling
- Security-focused project descriptions
- Penetration testing skill highlights
- Ethical hacking aesthetic

## Usage

1. Open `index.html` in a web browser
2. Type commands in the terminal
3. Use arrow keys to navigate command history
4. Press Tab for command auto-completion
5. Enjoy the authentic terminal experience!

## License

Free to use and modify for personal portfolios.

---

**Made with ❤️ for the cybersecurity community**
