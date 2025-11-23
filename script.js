const email = document.getElementById("email");
const telefono = document.getElementById("telefono");
const edad = document.getElementById("edad");
const pais = document.getElementById("pais");
const talleres = document.getElementsByName('checkbox-group');
const archivo = document.getElementById("archivo");

// errores (párrafos)
const error_edad = document.getElementById("error-edad");
const error_telefono = document.getElementById("error-telefono");
const error_pais = document.getElementById("error-pais");
const error_sexo = document.getElementById("error-radio");
const error_taller = document.getElementById("error-checkbox");
const error_id = document.getElementById("error-id");

function getSexo() {
    const op = document.querySelector('input[name="radio-group"]:checked');
    return op ? op.value : null;
}

function check_phone() {
    if (telefono.value.length !== 10) {
        return "El teléfono debe tener 10 caracteres";
    }
    if (!/^[0-9]+$/.test(telefono.value)) {
        return "El teléfono debe contener solo números";
    }
    return "";
}

function check_country() {
    return (pais.value === "") ? "Debe seleccionar un país" : "";
}

function check_sex() {
    return (getSexo() === null) ? "Debe seleccionar una opción" : "";
}

function check_talk() {
    for (let t of talleres) {
        if (t.checked) return "";
    }
    return "Debe seleccionar al menos una opción";
}

function check_age() {
    if (edad.value < 18) {
        return "Debe ser mayor de edad";
    }
    return "";
}

function check_file_format() {
    const archivo = document.getElementById("archivo").files[0];

    if (!archivo) {
        return "Debe seleccionar un archivo";
    }

    const tiposPermitidos = ["application/pdf", "image/png"];

    if (!tiposPermitidos.includes(archivo.type)) {
        return "El archivo debe ser PDF o PNG";
    }

    return "";
}

function validate() {
    let valid = true;

    // edad
    const e_edad = check_age();
    error_edad.textContent = e_edad;
    if (e_edad !== "") valid = false;

    // teléfono
    const e_tel = check_phone();
    error_telefono.textContent = e_tel;
    if (e_tel !== "") valid = false;

    // país
    const e_pais = check_country();
    error_pais.textContent = e_pais;
    if (e_pais !== "") valid = false;

    // sexo
    const e_sexo = check_sex();
    error_sexo.textContent = e_sexo;
    if (e_sexo !== "") valid = false;

    // talleres
    const e_taller = check_talk();
    error_taller.textContent = e_taller;
    if (e_taller !== "") valid = false;

    // archivo
    const e_archivo = check_file_format();
    error_id.textContent = e_archivo;
    if (e_archivo !== "") valid = false;

    return valid; // ✔️ importante
}
