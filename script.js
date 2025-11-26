

function actualizar(){
    const nombre = document.getElementById("nombre").value;
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const edad = document.getElementById("edad").value;
    
    const obraSocial = document.querySelector('input[name=obra-social]:checked');
    
    const contactos = document.querySelectorAll("#grupo-box input[type='checkbox']:checked");
    const listaContactos = Array.from(contactos).map(cb => cb.value);
    const textoContactos = listaContactos.length > 0 ? listaContactos.join(', '): "Ninguna";

    const fila = document.getElementById("fila-actualiza");

    const celdas = fila.cells;

    if (email.checkValidity() && password.value !== "" && email.value !== ""){
        console.log("entro if")
        celdas[0].textContent = nombre;
        celdas[1].textContent = email.value;
        celdas[2].textContent = password.value;
        celdas[3].textContent = edad;
        celdas[4].textContent = obraSocial ? obraSocial.value : 'No especificado';
        celdas[5].textContent = textoContactos;
    }
    else{
        alert("Complete todo el formulario");
    }

}


function agregar(){
    const nombre = document.getElementById("nombre").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const edad = document.getElementById("edad").value;
    const obraSocial = document.querySelector('input[name=obra-social]:checked')
    const contactos = document.querySelectorAll("#grupo-box input[type='checkbox']:checked");
    const listaContactos = Array.from(contactos).map(cb => cb.value);
    const textoContactos = listaContactos.length > 0 ? listaContactos.join(', '): "Ninguna";


    const tabla = document.getElementById("tabla").getElementsByTagName("tbody")[0]

    const nuevaFila = tabla.insertRow();

    const celdaNombre = nuevaFila.insertCell(0);
    const celdaEmail = nuevaFila.insertCell(1);
    const celdaPassword = nuevaFila.insertCell(2);
    const celdaEdad = nuevaFila.insertCell(3);
    const celdaObra = nuevaFila.insertCell(4);
    const celdaContacto = nuevaFila.insertCell(5);

    celdaNombre.textContent = nombre
    celdaEmail.textContent = email
    celdaPassword.textContent = password
    celdaEdad.textContent = edad
    celdaObra.textContent = obraSocial ? obraSocial.value : 'No especificado';
    celdaContacto.textContent = textoContactos
    limpiarCampos()
    
}

function limpiarCampos(){
    document.getElementById("nombre").value = "";
    document.getElementById("email").value = "";
    document.getElementById("password").value = "";
    document.getElementById("edad").value = "";
}

