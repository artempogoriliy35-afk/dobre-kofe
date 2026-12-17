const form = document.querySelector("form");
const result = document.querySelector("#result");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const name = document.querySelector("#name").value.trim();
  const message = document.querySelector("#message").value.trim();

  if (name === "" || message === "") {
    result.textContent = "Заповніть обидва поля";
  } else {
    result.textContent =
      "Демо: власник отримав би повідомлення від " +
      name +
      ": «" +
      message +
      "»";
  }
});
