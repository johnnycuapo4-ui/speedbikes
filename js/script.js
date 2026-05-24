const menuToggle = document.getElementById('menu-toggle');
const menu = document.getElementById('menu');

if(menuToggle){

    menuToggle.addEventListener('click', () => {
        menu.classList.toggle('active');
    });

}

const formulario = document.getElementById('formulario');

if(formulario){

    formulario.addEventListener('submit', function(e){

        e.preventDefault();

        const nombre = document.getElementById('nombre').value;
        const correo = document.getElementById('correo').value;
        const mensaje = document.getElementById('mensaje').value;

        if(nombre === '' || correo === '' || mensaje === ''){

            alert('Por favor complete todos los campos');

        }else{

            alert('Formulario enviado correctamente');
            formulario.reset();

        }

    });

}

const botones = document.querySelectorAll('.btn-info');

botones.forEach(boton => {

    boton.addEventListener('click', () => {

        alert('Moto deportiva disponible próximamente');

    });

});