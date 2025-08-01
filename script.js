function mostrarSeccion(id) {
  const secciones = document.querySelectorAll("main section");
  secciones.forEach(sec => sec.classList.remove("activo"));
  document.getElementById(id).classList.add("activo");
}
