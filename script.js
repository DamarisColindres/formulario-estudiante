document.getElementById("formularioEstudiante").addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Los datos fueron registrados correctamente.");

});

function imprimirFormulario() {

    window.print();

}