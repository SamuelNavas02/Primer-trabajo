// --- FILTRAR IMÁGENES POR CATEGORÍA (Destacados) ---
document.querySelectorAll("#inicio button[data-categoria]").forEach((boton) => {
  boton.addEventListener("click", () => {
    const categoria = boton.dataset.categoria || ""; // valor del botón ("" = Todos)
    const tarjetas = document.querySelectorAll("#inicio .card");

    tarjetas.forEach((tarjeta) => {
      const catTarjeta = tarjeta.dataset.categoria || "";
      if (!categoria || catTarjeta === categoria) {
        tarjeta.parentElement.style.display = "block";
      } else {
        tarjeta.parentElement.style.display = "none";
      }
    });
  });
});

// --- MOSTRAR DETALLE DE UNA IMAGEN ---
const galeriaImgs = document.querySelectorAll("#galeria img");
const detalleImg = document.querySelector("#detalle img");
const detalleTexto = document.querySelector("#detalle p.mt-3");
const detalleAside = document.querySelector("#detalle aside");

galeriaImgs.forEach((img) => {
  img.addEventListener("click", () => {
    const card = img.closest(".card");
    const descripcion = card.querySelector(".card-text")?.textContent?.trim() || "Sin descripción";
    // busca autor en la tarjeta (si existe)
    const autorTexto = card.querySelector(".autor")?.textContent?.trim()
      || card.querySelector(".text-muted")?.textContent?.trim()
      || "Autor desconocido";

    detalleImg.src = img.src;
    detalleTexto.textContent = descripcion;

    // actualizar solo el primer <p> del aside (el autor)
    const primerP = detalleAside.querySelector("p");
    if (primerP) {
      primerP.innerHTML = `<strong>Autor:</strong> ${autorTexto.replace(/^Autor:\s*/i, "")}`;
    }

    // desplaza al detalle
    window.location.href = "#detalle";
  });
});

// --- VALIDAR FORMULARIO DE CONTACTO ---
const formulario = document.querySelector("form");
if (formulario) {
  formulario.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = document.querySelector("#nombre").value.trim();
    const correo = document.querySelector("#correo").value.trim();
    const mensaje = document.querySelector("#mensaje").value.trim();

    if (!nombre || !correo || !mensaje) {
      alert("⚠️ Por favor, completa todos los campos.");
      return;
    }

    const correoValido = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    if (!correoValido.test(correo)) {
      alert("❌ Ingresa un correo electrónico válido.");
      return;
    }

    alert("✅ ¡Formulario enviado correctamente!");
    formulario.reset();
  });
}