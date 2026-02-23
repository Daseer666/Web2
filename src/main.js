import './style.css';

// Dark Mode Management
if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    document.documentElement.classList.add('dark');
}

// Protocol Generator Logic (Stub for now)
document.addEventListener('DOMContentLoaded', () => {
    const generateBtn = document.querySelector('button:has(.material-icons-round:contains("auto_awesome"))');
    if (generateBtn) {
        generateBtn.addEventListener('click', () => {
            alert('Generando protocolo inteligente...');
            // Add real logic here
        });
    }
});
