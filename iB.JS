// Configurar webcam
Webcam.set({
    width: 300,
    height: 500,
    image_format: "jpeg",
    jpeg_quality: 90
});

// Conectar webcam
Webcam.attach("#Photo");

// Función para tomar foto
function tomarFoto() {
    Webcam.snap(function(data_uri) {
        document.getElementById("Mostrar_foto").innerHTML =
            '<img src="' + data_uri + '"/>';
    });
}

// Evento del botón
document.getElementById("Tomar_FOTO").addEventListener(
    "click",
    tomarFoto
);
