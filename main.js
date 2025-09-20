document.addEventListener('DOMContentLoaded', (e)=>{
    const botones = document.querySelectorAll('.btn-primary');
    botones.forEach((boton)=>{
        boton.addEventListener('click', ()=>{
            setTimeout(()=>{
                // boton.classList.remove('btn-primary');
                boton.textContent = "Agregando al carrito...";
                // boton.classList.add("btn-info");
                boton.style.backgroundColor = '#9b9797';
            });
            setTimeout(()=>{
                // boton.remove("btn-info");
                boton.textContent = "Agregado al carrito";
                boton.style.backgroundColor = '#4ea052';
                // boton.classList.add("btn-primary");
            },3000);
            setTimeout(()=>{
                boton.textContent = "Agregar al carrito";
                boton.style.backgroundColor = '#cb96e4';
            },6000);
        });

        // const productos = document.querySelector()
    });

    // function leerDatos(){

    // }
    // Final del DOMContentLoad
});