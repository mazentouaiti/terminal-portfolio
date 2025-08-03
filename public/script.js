// Kali Linux Terminal Portfolio JavaScript
class TerminalPortfolio {
    constructor() {
        this.commandInput = document.getElementById('command-input');
        this.terminalContent = document.getElementById('terminal-content');
        this.currentLine = document.querySelector('.current-line');
        this.helpToggle = document.getElementById('helpToggle');
        this.helpTerminal = document.querySelector('.help-terminal');
        this.commandHistory = [];
        this.historyIndex = -1;
        this.helpVisible = true;
        
        this.commands = {
            'help': this.showHelp.bind(this),
            'about': this.showAbout.bind(this),
            'skills': this.showSkills.bind(this),
            'projects': this.showProjects.bind(this),
            'contact': this.showContact.bind(this),
            'certifications': this.showCertifications.bind(this),
            'clear': this.clearTerminal.bind(this),
            'history': this.showHistory.bind(this),
            'whoami': this.whoami.bind(this),
            'ls': this.listSections.bind(this),
            'pwd': this.printWorkingDirectory.bind(this),
            'neofetch': this.neofetch.bind(this),
            'exit': this.exitTerminal.bind(this),
            'sudo': this.sudoCommand.bind(this),
            'cat': this.catCommand.bind(this),
            'echo': this.echoCommand.bind(this),
            'date': this.dateCommand.bind(this),
            'uname': this.unameCommand.bind(this),
            'toggle-help': this.toggleHelp.bind(this)
        };

        this.init();
    }

    init() {
        this.commandInput.addEventListener('keydown', this.handleKeydown.bind(this));
        this.commandInput.addEventListener('input', this.handleInput.bind(this));
        
        // Help toggle functionality
        if (this.helpToggle) {
            this.helpToggle.addEventListener('click', this.toggleHelp.bind(this));
        }
        
        // Make command rows clickable
        this.initClickableCommands();
        
        // Focus on input when clicking anywhere on main terminal
        document.querySelector('.terminal-container').addEventListener('click', (e) => {
            this.commandInput.focus();
        });

        // Auto-focus on load
        this.commandInput.focus();

        // Add welcome animation
        this.addWelcomeAnimation();
    }

    initClickableCommands() {
        const commandRows = document.querySelectorAll('.command-row');
        commandRows.forEach(row => {
            row.addEventListener('click', (e) => {
                const commandItem = row.querySelector('.command-item-fixed');
                if (commandItem) {
                    const command = commandItem.textContent.trim();
                    // Skip if it's a shortcut description
                    if (!command.includes('↑') && !command.includes('Tab') && !command.includes('Ctrl')) {
                        this.commandInput.value = command;
                        this.commandInput.focus();
                        // Add visual feedback
                        row.style.background = 'rgba(0, 255, 0, 0.15)';
                        setTimeout(() => {
                            row.style.background = '';
                        }, 200);
                    }
                }
            });
        });
    }

    toggleHelp() {
        this.helpVisible = !this.helpVisible;
        if (this.helpVisible) {
            this.helpTerminal.style.display = 'block';
            this.addOutput("Help panel enabled. Commands are visible on the right.", 'output');
        } else {
            this.helpTerminal.style.display = 'none';
            this.addOutput("Help panel hidden. Type 'toggle-help' to show it again.", 'output');
        }
        this.addNewPromptLine();
        this.scrollToBottom();
    }

    addWelcomeAnimation() {
        setTimeout(() => {
            this.typeWriter("Welcome to Kali Linux Terminal Portfolio!", 50);
        }, 1000);
    }

    typeWriter(text, speed) {
        const outputDiv = document.createElement('div');
        outputDiv.className = 'output typing';
        this.terminalContent.insertBefore(outputDiv, this.currentLine);
        
        let i = 0;
        const timer = setInterval(() => {
            if (i < text.length) {
                outputDiv.textContent += text.charAt(i);
                i++;
            } else {
                clearInterval(timer);
                outputDiv.classList.remove('typing');
            }
        }, speed);
    }

    handleKeydown(e) {
        switch(e.key) {
            case 'Enter':
                e.preventDefault();
                this.executeCommand();
                break;
            case 'ArrowUp':
                e.preventDefault();
                this.navigateHistory('up');
                break;
            case 'ArrowDown':
                e.preventDefault();
                this.navigateHistory('down');
                break;
            case 'Tab':
                e.preventDefault();
                this.autoComplete();
                break;
            case 'l':
                if (e.ctrlKey) {
                    e.preventDefault();
                    this.clearTerminal();
                }
                break;
        }
    }

    handleInput(e) {
        // Auto-complete hints could be added here
    }

    executeCommand() {
        const command = this.commandInput.value.trim();
        if (!command) return;

        // Add command to history
        this.commandHistory.push(command);
        this.historyIndex = this.commandHistory.length;

        // Display the command
        this.addCommandLine(command);

        // Parse and execute command
        const [cmd, ...args] = command.split(' ');
        const lowerCmd = cmd.toLowerCase();

        if (this.commands[lowerCmd]) {
            this.commands[lowerCmd](args);
        } else {
            this.addOutput(`bash: ${cmd}: command not found`, 'error');
            this.addOutput("Type 'help' to see available commands.", 'warning');
        }

        // Clear input and create new line
        this.commandInput.value = '';
        this.addNewPromptLine();
        this.scrollToBottom();
    }

    addCommandLine(command) {
        const commandLine = document.createElement('div');
        commandLine.className = 'terminal-line';
        commandLine.innerHTML = `
            <span class="prompt">┌──(mazen㉿kali)-[~]</span>
        `;
        
        const commandLine2 = document.createElement('div');
        commandLine2.className = 'terminal-line';
        commandLine2.innerHTML = `
            <span class="prompt">└─$ </span>
            <span class="command">${command}</span>
        `;

        this.terminalContent.insertBefore(commandLine, this.currentLine);
        this.terminalContent.insertBefore(commandLine2, this.currentLine);
    }

    addOutput(content, className = 'output') {
        const outputDiv = document.createElement('div');
        outputDiv.className = className;
        
        if (typeof content === 'string') {
            outputDiv.innerHTML = content;
        } else {
            outputDiv.appendChild(content);
        }
        
        this.terminalContent.insertBefore(outputDiv, this.currentLine);
    }

    addNewPromptLine() {
        const promptLine = document.createElement('div');
        promptLine.className = 'terminal-line';
        promptLine.innerHTML = '<span class="prompt">┌──(mazen㉿kali)-[~]</span>';
        
        this.terminalContent.insertBefore(promptLine, this.currentLine);
        
        // Update current line prompt
        this.currentLine.querySelector('.prompt').textContent = '└─$ ';
    }

    navigateHistory(direction) {
        if (direction === 'up' && this.historyIndex > 0) {
            this.historyIndex--;
            this.commandInput.value = this.commandHistory[this.historyIndex];
        } else if (direction === 'down' && this.historyIndex < this.commandHistory.length - 1) {
            this.historyIndex++;
            this.commandInput.value = this.commandHistory[this.historyIndex];
        } else if (direction === 'down' && this.historyIndex === this.commandHistory.length - 1) {
            this.historyIndex++;
            this.commandInput.value = '';
        }
    }

    autoComplete() {
        const input = this.commandInput.value;
        const matches = Object.keys(this.commands).filter(cmd => cmd.startsWith(input));
        
        if (matches.length === 1) {
            this.commandInput.value = matches[0];
        } else if (matches.length > 1) {
            this.addOutput(matches.join('  '), 'output');
            this.addNewPromptLine();
        }
    }

    scrollToBottom() {
        // Scroll the terminal content container, not the whole page
        const terminalBody = document.querySelector('.terminal-body');
        if (terminalBody) {
            terminalBody.scrollTop = terminalBody.scrollHeight;
        }
    }

    showCertifications() {
        this.addOutput("[+] Professional Certifications & Achievements:", 'output');
        this.addOutput("");
        this.addOutput("    ┌─ Licensed PLC Automation Engineer", 'output');
        this.addOutput("    │  └── Industrial automation systems programming", 'output');
        this.addOutput("    │", 'output');
        this.addOutput("    ├─ Embedded Systems Specialist", 'output');
        this.addOutput("    │  └── Microcontroller programming and IoT development", 'output');
        this.addOutput("    │", 'output');
        this.addOutput("    ├─ Industrial IoT Solutions Expert", 'output');
        this.addOutput("    │  └── Connected industrial systems and protocols", 'output');
        this.addOutput("    │", 'output');
        this.addOutput("    └─ IT Engineering Student", 'output');
        this.addOutput("       └── Currently pursuing advanced engineering degree", 'output');
        this.addOutput("");
        this.addOutput("[+] Statistics:", 'output');
        this.addOutput("    • 5+ Completed Projects", 'output');
        this.addOutput("    • 2+ Professional Certifications", 'output');
        this.addOutput("    • 8+ Technology Stacks Mastered", 'output');
        this.addOutput("    • Industrial & Embedded Systems Focus", 'output');
    }

    // Command implementations
    showHelp() {
        this.addOutput("📋 Command Reference:", 'output');
        this.addOutput("", 'output');
        this.addOutput("🔍 Check the help panel on the right for a complete command reference!", 'output');
        this.addOutput("💡 The help panel shows all available commands and shortcuts.", 'output');
        this.addOutput("", 'output');
        this.addOutput("Quick commands:", 'output');
        this.addOutput("  • about, skills, projects, contact, certifications", 'output');
        this.addOutput("  • cat [file], ls, pwd, whoami, neofetch", 'output');
        this.addOutput("  • clear, history, toggle-help", 'output');
        this.addOutput("", 'output');
        this.addOutput("💡 Type 'toggle-help' to hide/show the help panel.", 'output');
    }

    showAbout() {
        const aboutContent = document.getElementById('about-content').cloneNode(true);
        aboutContent.style.display = 'block';
        aboutContent.removeAttribute('id');
        this.addOutput(aboutContent);
    }

    showSkills() {
        const skillsContent = document.getElementById('skills-content').cloneNode(true);
        skillsContent.style.display = 'block';
        skillsContent.removeAttribute('id');
        this.addOutput(skillsContent);
    }

    showProjects() {
        const projectsContent = document.getElementById('projects-content').cloneNode(true);
        projectsContent.style.display = 'block';
        projectsContent.removeAttribute('id');
        this.addOutput(projectsContent);
    }

    showContact() {
        const contactContent = document.getElementById('contact-content').cloneNode(true);
        contactContent.style.display = 'block';
        contactContent.removeAttribute('id');
        this.addOutput(contactContent);
    }

    clearTerminal() {
        const lines = this.terminalContent.querySelectorAll('.terminal-line:not(.current-line), .output, .error, .warning');
        lines.forEach(line => line.remove());
        
        // Add fresh welcome
        this.addOutput("Terminal cleared. Type 'help' for available commands.");
    }

    showHistory() {
        if (this.commandHistory.length === 0) {
            this.addOutput("No command history available.");
            return;
        }
        
        this.commandHistory.forEach((cmd, index) => {
            this.addOutput(`  ${index + 1}  ${cmd}`);
        });
    }

    whoami() {
        this.addOutput("mazen@kali-terminal");
        this.addOutput("Embedded Systems Engineer & Industrial Automation Specialist");
        this.addOutput("Building systems that bridge hardware and software.");
    }

    listSections() {
        this.addOutput("Available portfolio sections:");
        this.addOutput("about            skills           projects         contact");
        this.addOutput("");
        this.addOutput("Available files:");
        this.addOutput("readme.txt       skills.txt       projects.txt     contact.txt");
        this.addOutput("certifications.txt");
        this.addOutput("");
        this.addOutput("Use commands like 'about', 'skills', 'cat readme.txt' to explore each section.");
    }

    printWorkingDirectory() {
        this.addOutput("/home/mazen/portfolio/embedded-systems");
    }

    neofetch() {
        const neofetchOutput = `
<div class="ascii-art">
        ,.....                                        
      ,;;;;;;;;;;,                       mazen@kali-portfolio 
    ,;;;;;;;;;;;;;;;,                    ─────────────────────
   ;;;;;;;;;;;;;;;;;;;,                  OS: Kali GNU/Linux Rolling
  ;;;;;;;;;;;;;;;;;;;;;;;;,              Host: Portfolio Terminal
 ;;;;;;;;;;;;;;;;;;;;;;;;;;;,            Kernel: 6.1.0-kali9-amd64
 ;;;;;;;;;;;;;;;;;;;;;;;;;;;,            Uptime: Always Online
 ;;;;;;;;;;;;;;;;;;;;;;;;;;;,            Packages: Embedded Systems Tools
 ;;;;;;;;;;;;;;;;;;;;;;;;;;;,            Shell: portfolio-bash
 ;;;;;;;;;;;;;;;;;;;;;;;;;;;,            Resolution: Industrial Automation
  ;;;;;;;;;;;;;;;;;;;;;;;;,              Terminal: Kali Terminal
   ;;;;;;;;;;;;;;;;;;;;;;;,               CPU: Problem Solver (Embedded)
    ,;;;;;;;;;;;;;;;;;;;,                 Memory: PLC Programming Expert
      ,;;;;;;;;;;;;;;,                    GPU: Hardware-Software Bridge
        ,.....                            Specialization: Industrial IoT
                                          Location: Tunisia, Ariana
</div>`;
        this.addOutput(neofetchOutput);
    }

    exitTerminal() {
        this.addOutput("Thank you for visiting my portfolio!");
        this.addOutput("Connection to portfolio terminal closed.");
        setTimeout(() => {
            if (confirm("Close terminal?")) {
                window.close();
            }
        }, 1000);
    }

    sudoCommand(args) {
        if (args.length === 0) {
            this.addOutput("usage: sudo COMMAND", 'error');
            return;
        }
        
        const command = args.join(' ');
        this.addOutput(`[sudo] password for root: `, 'warning');
        this.addOutput("sudo: Access granted. You already have root privileges in this portfolio!", 'output');
        
        // Execute the command after sudo
        setTimeout(() => {
            const [cmd, ...cmdArgs] = args;
            if (this.commands[cmd.toLowerCase()]) {
                this.commands[cmd.toLowerCase()](cmdArgs);
            } else {
                this.addOutput(`sudo: ${cmd}: command not found`, 'error');
            }
        }, 500);
    }

    catCommand(args) {
        if (args.length === 0) {
            this.addOutput("usage: cat [file]", 'error');
            return;
        }
        
        const filename = args[0];
        const files = {
            'readme.txt': 'Welcome to Mazen Touaiti\'s portfolio terminal!\nEmbedded Systems Engineer & Industrial Automation Specialist\nSpecializing in PLC programming, IoT solutions, and industrial process control.\nUse the help command to explore my skills and projects.',
            'skills.txt': 'Programming: C/C++, Python, JavaScript, Java, Ladder Logic\nEmbedded: ARM Cortex-M, ESP32, STM32, Arduino, Raspberry Pi\nIndustrial: Siemens S7, Allen Bradley, HMI Design, SCADA\nProtocols: Modbus, Profibus, CAN Bus, Ethernet/IP\nTools: TIA Portal, EPLAN, Proteus, Altium Designer, Git',
            'contact.txt': 'Email: touaitimazen@gmail.com\nPhone: +216 54 609 427\nLocation: Tunisia, Ariana\nLinkedIn: linkedin.com/in/mazen-touaiti-37ba42233/\nGitHub: github.com/mazentouaiti',
            'projects.txt': '1. Industrial Process Control System - PLC Automation\n2. TravelWise Flight Management - Java Web Application\n3. Agil Distribution App - Flutter Mobile App\n4. Smart Car Controller - ESP32 IoT System\n5. Robot Arm ESP32 Controller - Embedded Control System',
            'certifications.txt': 'Licensed PLC Automation Engineer\nEmbedded Systems Specialist\nIndustrial IoT Solutions Expert\nProcess Control Systems Certified'
        };
        
        if (files[filename]) {
            this.addOutput(files[filename]);
        } else {
            this.addOutput(`cat: ${filename}: No such file or directory`, 'error');
            this.addOutput("Available files: readme.txt, skills.txt, contact.txt, projects.txt, certifications.txt", 'warning');
        }
    }

    echoCommand(args) {
        const message = args.join(' ');
        this.addOutput(message || '');
    }

    dateCommand() {
        const now = new Date();
        this.addOutput(now.toString());
    }

    unameCommand(args) {
        if (args.includes('-a')) {
            this.addOutput("Linux kali-portfolio 6.1.0-kali9-amd64 #1 SMP PREEMPT_DYNAMIC Debian 6.1.27-1kali1 (2023-05-12) x86_64 GNU/Linux");
        } else {
            this.addOutput("Linux");
        }
    }
}

// Matrix rain effect (optional)
class MatrixRain {
    constructor() {
        this.canvas = document.createElement('canvas');
        this.ctx = this.canvas.getContext('2d');
        this.canvas.style.position = 'fixed';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.style.width = '100%';
        this.canvas.style.height = '100%';
        this.canvas.style.pointerEvents = 'none';
        this.canvas.style.zIndex = '-1';
        this.canvas.style.opacity = '0.1';
        
        document.body.appendChild(this.canvas);
        
        this.resizeCanvas();
        this.characters = "01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン";
        this.fontSize = 14;
        this.columns = this.canvas.width / this.fontSize;
        this.drops = [];
        
        for (let i = 0; i < this.columns; i++) {
            this.drops[i] = 1;
        }
        
        this.animate();
        
        window.addEventListener('resize', () => this.resizeCanvas());
    }
    
    resizeCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        this.columns = this.canvas.width / this.fontSize;
        this.drops = [];
        for (let i = 0; i < this.columns; i++) {
            this.drops[i] = 1;
        }
    }
    
    animate() {
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.ctx.fillStyle = '#00ff00';
        this.ctx.font = this.fontSize + 'px monospace';
        
        for (let i = 0; i < this.drops.length; i++) {
            const text = this.characters.charAt(Math.floor(Math.random() * this.characters.length));
            this.ctx.fillText(text, i * this.fontSize, this.drops[i] * this.fontSize);
            
            if (this.drops[i] * this.fontSize > this.canvas.height && Math.random() > 0.975) {
                this.drops[i] = 0;
            }
            this.drops[i]++;
        }
        
        requestAnimationFrame(() => this.animate());
    }
}

// Initialize the terminal when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new TerminalPortfolio();
    
    // Uncomment the line below to enable matrix rain effect
    // new MatrixRain();
});

// Easter eggs and hidden commands
document.addEventListener('keydown', (e) => {
    // Konami code easter egg
    const konamiCode = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];
    if (!window.konamiIndex) window.konamiIndex = 0;
    
    if (e.keyCode === konamiCode[window.konamiIndex]) {
        window.konamiIndex++;
        if (window.konamiIndex === konamiCode.length) {
            console.log("🎉 Konami Code activated! You found the easter egg!");
            window.konamiIndex = 0;
        }
    } else {
        window.konamiIndex = 0;
    }
});
