const titulos = document.querySelectorAll(".titulo");

// Recorremos cada uno y le añadimos los eventos
titulos.forEach(titulo => {
    titulo.addEventListener("mouseover", () => {
        titulo.style.fontSize = "55px";
    });

    titulo.addEventListener("mouseout", () => {
        titulo.style.fontSize = "40px";
    });
});

