window.KidsAudio = {
    enabled: true,
    play(frequency = 600, duration = 0.12) {
        if (!this.enabled) return;
        try {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (!AudioContext) return;
            const context = new AudioContext();
            const oscillator = context.createOscillator();
            const gain = context.createGain();
            oscillator.frequency.value = frequency;
            oscillator.connect(gain);
            gain.connect(context.destination);
            gain.gain.setValueAtTime(0.12, context.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + duration);
            oscillator.start();
            oscillator.stop(context.currentTime + duration);
            oscillator.onended = () => context.close();
        } catch (error) {
            console.warn("Audio unavailable:", error);
        }
    },
    click() { this.play(650, 0.08); },
    reward() { this.play(950, 0.25); },
    welcome() { this.play(520, 0.3); },
    toggle() { this.enabled = !this.enabled; return this.enabled; }
};

document.addEventListener("click", event => {
    if (event.target.closest("button, .btn, .world-card")) {
        window.KidsAudio.click();
    }
});
