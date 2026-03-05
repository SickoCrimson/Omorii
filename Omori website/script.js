const bulb = document.getElementById('bulb'); // Matches the <img> ID
const backgroundMusic = document.getElementById('ost'); // Matches the <audio> ID

if (bulb && backgroundMusic) {
    bulb.onclick = function() {
        console.log("Bulb was clicked!"); // This helps us test
        if (backgroundMusic.paused) {
            backgroundMusic.play();
            bulb.style.opacity = "1";
        } else {
            backgroundMusic.pause();
            bulb.style.opacity = "0.5";
        }
    };
}

// 2. THE NAVIGATION ICONS (These will have the hover sound)
const menuLinks = document.querySelectorAll('.link-box'); // ONLY things with class="link-box"
const hoverSound = document.getElementById('hover-sound');

if (hoverSound) {
    menuLinks.forEach(link => {
        link.addEventListener('mouseenter', () => {
            hoverSound.currentTime = 0; 
            hoverSound.volume = 0.5;
            hoverSound.play();
        });
    });
}