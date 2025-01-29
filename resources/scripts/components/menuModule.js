// menuModule.js

// Function to initialize the mobile menu
export function initMobileMenu() {

    // Function to close the mobile menu
    function closeMobileMenu() {
        const navLinks = document.querySelectorAll('.site-menu.active .nav-item');
        if (navLinks.length > 0) {
            document.querySelector('#hamburger').click();
        }
    }

    // Toggle menu and hamburger animation
    document.querySelector("#hamburger").addEventListener("click", function () {
        document.querySelectorAll(".bar").forEach(bar => bar.classList.toggle("animate"));
        document.querySelector(".site-menu").classList.toggle("active");
        this.classList.toggle("active");
    });

    // Close mobile menu when any nav-item is clicked
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener("click", closeMobileMenu);
    });

    // Prevent the down arrow click from navigating the link
    document.querySelectorAll('.downarrow').forEach(arrow => {
        arrow.addEventListener('click', function (e) {
            e.stopPropagation();  // Prevent the event from propagating to the parent menu
            e.preventDefault();    // Prevent the link from being followed

            // Close all other sub-menus
            document.querySelectorAll('.sub-menu.active').forEach(subMenu => {
                if (subMenu !== arrow.closest('.menu-item').querySelector('.sub-menu')) {
                    subMenu.classList.remove('active');
                }
            });

            // Toggle the clicked sub-menu
            const parentMenuItem = arrow.closest('.menu-item');
            const subMenu = parentMenuItem.querySelector('.sub-menu');
            if (subMenu) {
                subMenu.classList.toggle('active');  // Toggle sub-menu visibility
            }
        });
    });
}
