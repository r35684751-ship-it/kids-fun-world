(function () {
  "use strict";

  function safeText(value, max = 80) {
    return String(value || "")
      .replace(/[<>]/g, "")
      .trim()
      .slice(0, max);
  }

  window.KidsSafe = {
    text: safeText,
    validAge: age => Number.isInteger(Number(age)) &&
      Number(age) >= 4 && Number(age) <= 14,
    validName: name => /^[\p{L}\p{M} .'-]{1,40}$/u.test(
      safeText(name, 40)
    )
  };

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(
      'input[type="text"],input[name*="name" i]'
    ).forEach(input => {
      input.maxLength = Math.min(input.maxLength || 40, 40);
    });

    document.querySelectorAll('input[type="number"]').forEach(input => {
      if (input.name.toLowerCase().includes("age")) {
        input.min = "4";
        input.max = "14";
      }
    });
  });
})();
