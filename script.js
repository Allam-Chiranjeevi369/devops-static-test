document.addEventListener('DOMContentLoaded', () => {
    const ctaButton = document.getElementById('cta-button');

    if (ctaButton) {
        ctaButton.addEventListener('click', () => {
            console.log('Location check triggered for deployment logs.');
            alert('Live GPS tracking connected! We are currently parked downtown.');
        });
    }
});