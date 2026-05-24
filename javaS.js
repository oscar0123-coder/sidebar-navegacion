const e_menuToggle = document.querySelector('.menuToggle')
const e_navegacion = document.querySelector('.navegacion')
const e_navegacion2 = document.querySelector('.navegacion2')
const lista = Array.from( document.querySelectorAll('.lista'))
const listas = Array.from( document.querySelectorAll('.listas'))


e_menuToggle.onclick=function(){
    e_navegacion.classList.toggle('abrir')
    e_navegacion2.classList.toggle('abrir')
    /* Asociando con el bloque del menu */
    /* Lista asociado a los 5 elementos */
}

/* Lista.foreach cada vez que alguien le de click a los elementos de la lista ejecuta la funcion activar link */
lista.forEach((item)=>
    item.addEventListener('click', activarLink,)
)

/* Recorre toda la lista y les quita el activo */
function activarLink(){
    lista.forEach((item)=>
    item.classList.remove('active'))

    this.classList.add('active')

    listas.forEach((item)=>
    item.classList.remove('active'))

    let posicion = lista.indexOf(this);
    listas[posicion].classList.add('active');
}
