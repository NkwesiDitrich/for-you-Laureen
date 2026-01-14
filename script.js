let currentPage = 0;
const pages = [
    'landing',
    'page1',
    'page2',
    'page3',
    'page4',
    'page5',
    'page6',
    'page7',
    'page8',
    'page9',
    'page10',
    'page11',
    'page12',
    'page13',
    'final'
];

function nextPage() {
    if (currentPage >= pages.length - 1) return;
    
    const currentPageElement = document.getElementById(pages[currentPage]);
    
    // Fade out and slide current page
    currentPageElement.style.opacity = '0';
    currentPageElement.style.transform = 'translateX(-100px) scale(0.95)';
    
    setTimeout(() => {
        currentPageElement.classList.remove('active');
        
        // Move to next page
        currentPage++;
        
        if (currentPage < pages.length) {
            const nextPageElement = document.getElementById(pages[currentPage]);
            nextPageElement.style.opacity = '0';
            nextPageElement.style.transform = 'translateX(100px) scale(0.95)';
            nextPageElement.classList.add('active');
            
            // Fade in and slide next page
            setTimeout(() => {
                nextPageElement.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
                nextPageElement.style.opacity = '1';
                nextPageElement.style.transform = 'translateX(0) scale(1)';
                
                // Allow scrolling on final page
                if (pages[currentPage] === 'final') {
                    document.body.style.overflow = 'auto';
                    document.body.style.overflowX = 'hidden';
                    document.body.classList.add('final-page');
                } else {
                    document.body.style.overflow = 'hidden';
                    document.body.classList.remove('final-page');
                }
            }, 50);
        }
    }, 300);
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Add smooth scroll behavior (but allow scroll on final page)
    document.body.style.overflow = 'hidden';
    
    // Add touch swipe support for mobile
    let touchStartX = 0;
    let touchEndX = 0;
    
    document.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });
    
    document.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        // Swipe left to go to next page (only if not on final page)
        if (diff > swipeThreshold && currentPage < pages.length - 1) {
            nextPage();
        }
    }
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'Enter' || e.key === ' ') {
            if (currentPage < pages.length - 1) {
                nextPage();
            }
        }
    });
});
