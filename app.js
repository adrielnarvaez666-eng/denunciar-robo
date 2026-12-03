const form = document.querySelector("#incident-form");
const result = document.querySelector("#result");
const resultDetails = document.querySelector("#result-details");
const closeResult = document.querySelector("#close-result");

const fields = [
  { name: "Fecha", id: "date" },
  { name: "Hora aproximada", id: "time" },
  { name: "País", id: "country" },
  { name: "Ciudad o localidad", id: "city" },
  { name: "Monto estimado", id: "amount" },
  { name: "Calle o lugar donde ocurrió", id: "street" },
  { name: "Descripción del incidente", id: "incident-details", wide: true },
  { name: "Nombre o alias", id: "person-name" },
  { name: "Género", id: "gender" },
  { name: "Descripción observable", id: "description", wide: true },
  { name: "Lugares donde fue vista", id: "sightings", wide: true }
];

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  resultDetails.replaceChildren();

  fields.forEach((field) => {
    const control = document.getElementById(field.id);
    const value = control.value.trim();
    if (!value) return;

    const item = document.createElement("div");
    item.className = field.wide ? "result-item wide" : "result-item";

    const label = document.createElement("dt");
    label.textContent = field.name;
    const detail = document.createElement("dd");
    detail.textContent = field.id === "amount"
      ? `${value}${document.getElementById("currency").value.trim() ? ` ${document.getElementById("currency").value.trim()}` : ""}`
      : value;

    item.append(label, detail);
    resultDetails.append(item);
  });

  result.hidden = false;
  result.scrollIntoView({ behavior: "smooth", block: "start" });
});

closeResult.addEventListener("click", () => {
  result.hidden = true;
});

form.addEventListener("reset", () => {
  result.hidden = true;
});
