// Definición de colores para Tailwind CSS
        tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['Inter', 'sans-serif'],
                    },
                    colors: {
                        // Colores principales que replican el look
                        'dark-bg-primary': '#0d1729', // Fondo principal oscuro, azul marino profundo
                        'dark-bg-secondary': '#121e33', // Fondo para secciones/tarjetas
                        'primary-cyan': '#06b6d4', // Cian brillante para acentos
                        'text-light': '#e2e8f0', // Texto claro
                        'text-muted': '#94a3b8', // Texto secundario
                        'header-bg': '#0b1226', // Fondo de la cabecera (ligeramente distinto)
                    },
                }
            }
        }
        document.addEventListener('DOMContentLoaded', () => {
            const menuButton = document.getElementById('menuButton');
            const mobileMenu = document.getElementById('mobileMenu');

            if (menuButton && mobileMenu) {
                menuButton.addEventListener('click', () => {
                    mobileMenu.classList.toggle('hidden');
                });
            }
            document.querySelectorAll('#mobileMenu a').forEach(link => {
                link.addEventListener('click', () => {
                    mobileMenu.classList.add('hidden');
                });
            });
        });