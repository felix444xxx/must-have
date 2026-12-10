"use strict";

const orderForm = document.forms.namedItem("order");
const submitButton = orderForm.querySelector('button[type="submit"]');

orderForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(orderForm);
  const name = data.get("name").trim();
  const phone = data.get("phone").trim();
  const digits = phone.replace(/\D/g, "");
  const validPhone = /^[+\d()\s-]+$/.test(phone) && /^(7|8)\d{10}$/.test(digits);

  if (name.length < 2 || !validPhone) {
    const message = name.length < 2
      ? "Введите имя минимум из двух символов."
      : "Введите телефон в формате +7 (900) 123-45-67.";
    showMessage("error", "Проверьте данные", message);
    return;
  }

  console.log("Учебный заказ", { name, phone });
  showMessage("success", "Учебный заказ оформлен", "Проверка прошла. Данные остались в браузере.");
  orderForm.reset();
});

submitButton.disabled = false;

function showMessage(icon, title, text) {
  if (window.Swal) {
    window.Swal.fire({ icon, title, text, confirmButtonText: "Понятно" });
  } else {
    window.alert(title + "\n" + text);
  }
}
