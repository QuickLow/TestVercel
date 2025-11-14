// Simple JavaScript functionality
document.addEventListener('DOMContentLoaded', function() {
    const clickBtn = document.getElementById('clickBtn');
    const message = document.getElementById('message');
    let clickCount = 0;

    clickBtn.addEventListener('click', function() {
        clickCount++;
        
        if (clickCount === 1) {
            message.textContent = '👍 Bagus! Klik lagi untuk kejutan!';
        } else if (clickCount === 2) {
            message.textContent = '🎉 Wow! Kamu punya energi!';
        } else if (clickCount === 3) {
            message.textContent = '🚀 Luar biasa! Coba refresh halaman...';
        } else {
            message.textContent = `✨ Sudah ${clickCount} kali diklik! Semangat terus!`;
        }

        // Add animation
        clickBtn.style.animation = 'none';
        setTimeout(() => {
            clickBtn.style.animation = 'pulse 0.3s ease';
        }, 10);
    });

    // Log to console
    console.log('%cSelamat datang! 👋', 'color: #667eea; font-size: 20px; font-weight: bold;');
    console.log('Project ini siap di-deploy ke Vercel!');
});

// Pulse animation for button
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0%, 100% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.1);
        }
    }
`;
document.head.appendChild(style);
