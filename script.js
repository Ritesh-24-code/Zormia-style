(function() {
    function setResponsiveClass() {
        let body = document.body;
        body.classList.remove('mobile', 'tablet', 'desktop');
        if (window.innerWidth <= 700) {
            body.classList.add('mobile');
            document.querySelectorAll("i")[0].style.visibility = "visible";

        } else if (window.innerWidth <= 1024) {
            body.classList.add('tablet');
        } else {
            body.classList.add('desktop');
        }
    }
    window.addEventListener('resize', setResponsiveClass);
    window.addEventListener('DOMContentLoaded', setResponsiveClass);

    // Function to retrigger navbar sliding animation on bars click
    function triggerNavbarSlide() {
        var navbar = document.querySelector('nav');
        if (navbar) {
            navbar.classList.remove('animation');
            // Force reflow to restart animation
            void navbar.offsetWidth;
            navbar.classList.add('animation');
        }
    }

    // Attach to bars icon (first <i> element)
    var bars = document.querySelectorAll('i')[0];
    if (bars) {
        bars.addEventListener('click', triggerNavbarSlide);
    }


})();