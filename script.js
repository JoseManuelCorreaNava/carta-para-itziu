const boton = document.getElementById('btnAbrir');
const portada = document.getElementById('portada');
const carta = document.getElementById('carta');
const musica = document.getElementById('musicaFondo');

// Función para crear las burbujas de Kanji
function crearKanji() {
    const kanji = document.createElement('div');
    kanji.classList.add('kanji-burbuja');
    kanji.innerText = '喜喜';
    
    // Posición horizontal y tamaño aleatorio
    kanji.style.left = Math.random() * 100 + 'vw';
    kanji.style.fontSize = Math.random() * 20 + 20 + 'px'; 
    kanji.style.animationDuration = Math.random() * 5 + 5 + 's'; 
    
    document.body.appendChild(kanji);
    
    // Eliminar el kanji para no trabar el navegador
    setTimeout(() => {
        kanji.remove();
    }, 10000);
}

boton.addEventListener('click', () => {
    // 1. Reproducir la música
    musica.play();

    // 2. Transición de pantallas
    portada.classList.add('oculto');
    carta.classList.remove('oculto');
    carta.classList.add('mostrar');

    // 3. Iniciar la lluvia de kanjis (uno cada 800 milisegundos)
    setInterval(crearKanji, 800);

    // 4. Mostrar las 5 fotos, una cada 5 segundos
    let tiempo = 5000; 
    for (let i = 1; i <= 5; i++) {
        setTimeout(() => {
            const foto = document.getElementById(`foto${i}`);
            if(foto) foto.style.opacity = '1';
        }, tiempo);
        tiempo += 5000; 
    }
});