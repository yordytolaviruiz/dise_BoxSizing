// Demo Interactiva de Box-Sizing - Estilo Futurista

const widthSlider = document.getElementById('widthSlider');
const paddingSlider = document.getElementById('paddingSlider');
const borderSlider = document.getElementById('borderSlider');

const widthValue = document.getElementById('widthValue');
const paddingValue = document.getElementById('paddingValue');
const borderValue = document.getElementById('borderValue');

const demoContentBox = document.getElementById('demoContentBox');
const demoBorderBox = document.getElementById('demoBorderBox');

const totalContentBox = document.getElementById('totalContentBox');
const totalBorderBox = document.getElementById('totalBorderBox');

function updateBoxes() {
    const width = parseInt(widthSlider.value);
    const padding = parseInt(paddingSlider.value);
    const border = parseInt(borderSlider.value);
    
    // Actualizar valores mostrados
    widthValue.textContent = `${width}px`;
    paddingValue.textContent = `${padding}px`;
    borderValue.textContent = `${border}px`;
    
    // Aplicar estilos
    [demoContentBox, demoBorderBox].forEach(box => {
        box.style.width = `${width}px`;
        box.style.padding = `${padding}px`;
        box.style.borderWidth = `${border}px`;
    });
    
    // Calcular totales
    // content-box: width + padding*2 + border*2
    const contentBoxTotal = width + (padding * 2) + (border * 2);
    // border-box: width (incluye padding y border)
    const borderBoxTotal = width;
    
    totalContentBox.textContent = `Total: ${contentBoxTotal}px`;
    totalBorderBox.textContent = `Total: ${borderBoxTotal}px`;
    
    // Efecto visual para content-box cuando es mayor
    if (contentBoxTotal > borderBoxTotal) {
        demoContentBox.style.boxShadow = `0 0 20px rgba(255, 46, 99, 0.5)`;
        demoBorderBox.style.boxShadow = `0 0 20px rgba(0, 255, 135, 0.3)`;
    } else {
        demoContentBox.style.boxShadow = `0 0 15px rgba(255, 46, 99, 0.3)`;
        demoBorderBox.style.boxShadow = `0 0 15px rgba(0, 255, 135, 0.3)`;
    }
}

// Event listeners
widthSlider.addEventListener('input', updateBoxes);
paddingSlider.addEventListener('input', updateBoxes);
borderSlider.addEventListener('input', updateBoxes);

// Efecto de sonido para interacción (opcional)
widthSlider.addEventListener('input', () => {
    playSound('high');
});

paddingSlider.addEventListener('input', () => {
    playSound('mid');
});

borderSlider.addEventListener('input', () => {
    playSound('low');
});

function playSound(type) {
    // Simulación de sonidos usando el Web Audio API
    if (typeof AudioContext !== 'undefined') {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        // Frecuencias diferentes para cada slider
        switch(type) {
            case 'high':
                oscillator.frequency.value = 800;
                break;
            case 'mid':
                oscillator.frequency.value = 600;
                break;
            case 'low':
                oscillator.frequency.value = 400;
                break;
        }
        
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.1);
    }
}

// Inicializar
updateBoxes();

// Log con estilo
console.log('%c📦 Box-sizing Demo - VERSIÓN FUTURISTA', 'font-size: 16px; font-family: Orbitron; color: #00f3ff; text-shadow: 0 0 5px #00f3ff');
console.log('%c🎮 Ajusta los sliders para ver la diferencia!', 'color: #00ff87; font-weight: bold');
console.log('%c✨ border-box siempre mantiene el tamaño total = width declarado', 'color: #88d3ff;');

// Efecto de inicialización
setTimeout(() => {
    demoContentBox.style.transform = 'scale(1.1)';
    demoBorderBox.style.transform = 'scale(1.1)';
    setTimeout(() => {
        demoContentBox.style.transform = 'scale(1)';
        demoBorderBox.style.transform = 'scale(1)';
    }, 300);
}, 500);