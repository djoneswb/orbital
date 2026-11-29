
var campo = document.querySelector('input[name="busca"]');
var noticias = document.querySelectorAll('.noticia');
var aviso = document.getElementById('aviso');

function pesquisar() {
    var texto = campo.value.toLowerCase();
    var quantidade = 0;
    for (var i = 0; i < noticias.length; i++) {
        if (noticias[i].textContent.toLowerCase().includes(texto)) {
            noticias[i].style.display = '';
            quantidade++;
        } else {
            noticias[i].style.display = 'none';
        }
    }
    aviso.hidden = quantidade !== 0;
}


if (aviso) {
    var parametros = new URLSearchParams(window.location.search);
    campo.value = parametros.get('busca') || '';
    pesquisar();
    campo.addEventListener('input', pesquisar);
}


function mostrarBusca() {
    var campo = document.getElementById("campoBusca");

    if (campo.style.display == "block") {
        campo.style.display = "none";
    } else {
        campo.style.display = "block";
        campo.focus();
    }
}