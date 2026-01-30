document.addEventListener('DOMContentLoaded', () => {
    const btnCta = document.querySelector('.btn-cta');
    
    btnCta.addEventListener('click', () => {
        let nombre = prompt("¡Bacán! ¿Cuál es tu nombre, panita?");
        if (nombre) {
            let direccion = prompt(`¡Listo ${nombre}! ¿A qué dirección te llevamos?`);
            if (direccion) {
                alert(`¡De una! Estamos enviando la unidad más cercana de El Combo Amarillo a "${direccion}". ¡Atento al celular!`);
            } else {
                alert("Necesitamos tu dirección para poder recogerte.");
            }
        } else {
            alert("¡No seas tímido! Dinos tu nombre para pedir tu taxi.");
        }
    });

    // Efecto de aparición suave al hacer scroll para las tarjetas
    const cards = document.querySelectorAll('.profile-card, .item, .service-card');
    const animateOnScroll = () => {
        cards.forEach(card => {
            const cardTop = card.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;

            if (cardTop < windowHeight * 0.85) { // Aparece cuando el 85% de la tarjeta es visible
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }
        });
    };

    // Inicializar estados para la animación
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.8s ease-out';
    });

    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll(); // Llama una vez al cargar para elementos visibles inicialmente
});