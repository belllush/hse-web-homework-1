const form = document.querySelector("#feedback-form");
const rating = document.querySelector("#rating");
const ratingValue = document.querySelector("#rating-value");
const preview = document.querySelector("#feedback-preview");

function updateRating() {
  ratingValue.value = `${rating.value} из 5`;
}

rating.addEventListener("input", updateRating);
form.addEventListener("reset", () => {
  ratingValue.value = `${rating.defaultValue} из 5`;
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  document.querySelector("#preview-name").textContent = form.elements.name.value.trim();
  document.querySelector("#preview-subject").textContent = form.elements.subject.selectedOptions[0].textContent;
  document.querySelector("#preview-rating").textContent = ratingValue.value;
  document.querySelector("#preview-message").textContent = form.elements.message.value.trim();
  preview.showModal();
});

document.querySelector("#preview-button").disabled = false;
