//validacion de nombre //
function validar_nom() {
    let nombre = document.getElementById("nombre").value; 
    let msj = document.getElementById("msjnombre");
    let sololetras = /^[a-zA-Z\s]+$/.test(nombre);
    if (nombre.length < 3 || sololetras == false) 
        {
        msj.innerHTML = "Error,solo debe Nombre y Apellido"; 
        msj.className = "form-text error";
        return false;
    } 
    msj.innerHTML = "";
    return true;
}
// validacion de dni //
function validar_DNI() {
    let dni = document.getElementById("dni").value.trim();
    let msj = document.getElementById("msjdni");
    console.log(dni); 
    if (isNaN(dni) || dni.length != 8) 
        { 
        msj.innerHTML = "DNI Invalido,deben ser 8 digitos";
        msj.className = "form-text error";
        return false;
    } else 
        {
        msj.innerHTML = "";
        return true;
    }
}
//validacion de edad //
function validar_fecha() {
    let fechaingresada = document.getElementById("fecha").value;
    let msj = document.getElementById("msjfecha");
    if (fechaingresada == "") 
        {
        msj.innerHTML = "Ingrese una fecha"; 
        msj.className = "form-text error";
        return false;
    }

    let hoy = new Date();
    let fechanac = new Date(fechaingresada);
    let edad = hoy.getFullYear() - fechanac.getFullYear();
    let mes = hoy.getMonth() - fechanac.getMonth();
    if (mes < 0 || (mes === 0 && hoy.getDate() < fechanac.getDate())) 
        {
        edad--;
    }

    if (edad < 18) {
        msj.innerHTML = "Tienes que ser mayor de 18 para anotarte ";
        msj.className = "form-text error";
        return false;
    } 
    msj.innerHTML = "";
    return true;
}

function validar() {
    let v1 = validar_nom();
    let v2 = validar_DNI();
    let v3 = validar_fecha();

    let general = document.getElementById("msjgeneral");
    if (v1 && v2 && v3) {
        general.innerHTML = "Inscripción validada con exito";
        general.className = "text-center fw-bold exito mt-3";
    } else {
        general.innerHTML = ""; 
    }
}
// preguntas progresivas //
function preguntas() {
    let divrespuestas = document.getElementById("divrespuestas");
    divrespuestas.classList.remove("d-none");
    divrespuestas.innerHTML = ""; 

    let nac = prompt("1. ¿Cual es tu nacionalidad?");
    if (nac == null) {
        divrespuestas.innerHTML = "<span class='error'>No respondiste nada.</span>";
        return;
    }

    let nivel = prompt("2. ¿Cual es tu nivel de conocimiento en programacion? (Basico / Intermedio / Avanzado)");
    if (nivel == null) {
        divrespuestas.innerHTML = "<span class='error'>No respondiste nada.</span>";
        return;
    }

    let motivo = prompt("3. ¿Por que elegiste esta carrera?");
    if (motivo == null) {
        divrespuestas.innerHTML = "<span class='error'>No respondiste nada.</span>";
        return;
    }
    divrespuestas.innerHTML = `
        <h5 class="mb-3">Respuestas:</h5>
        <p><strong>Nacionalidad:</strong> ${nac}</p>
        <p><strong>Nivel:</strong> ${nivel}</p>
        <p><strong>Motivo:</strong> ${motivo}</p>
    `;
}