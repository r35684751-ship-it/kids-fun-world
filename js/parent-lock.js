(function () {
  if (!location.pathname.endsWith("parent.html")) return;

  const KEY = "kidsParentPin";
  const main = document.querySelector("main");
  if (!main) return;

  main.style.display = "none";

  const lock = document.createElement("div");
  lock.id = "parent-pin-lock";
  lock.style.cssText = "max-width:420px;margin:60px auto;padding:30px 22px;background:white;border-radius:24px;text-align:center;box-shadow:0 10px 35px #0002;font-family:Arial,sans-serif";

  lock.innerHTML = `
    <div style="font-size:55px">🔐</div>
    <h2>Parent Dashboard Security</h2>
    <p id="pin-message">Enter your 4-digit Parent PIN.</p>
    <input id="parent-pin-input" type="password" inputmode="numeric" maxlength="4" placeholder="Enter 4-digit PIN" style="padding:14px;width:100%;box-sizing:border-box;border:2px solid #ddd;border-radius:12px;text-align:center;font-size:22px;letter-spacing:8px">
    <button id="parent-pin-button" style="margin-top:18px;padding:13px 25px;background:#7657df;color:white;border:0;border-radius:12px;font-weight:bold;font-size:16px">Continue</button>
  `;

  document.body.insertBefore(lock, main);

  const input = lock.querySelector("#parent-pin-input");
  const message = lock.querySelector("#pin-message");
  const button = lock.querySelector("#parent-pin-button");

  const savedPin = localStorage.getItem(KEY);
  message.textContent = savedPin
    ? "Enter your Parent PIN to continue."
    : "Create a new 4-digit Parent PIN.";

  button.onclick = () => {
    const pin = input.value.trim();

    if (!/^\d{4}$/.test(pin)) {
      message.textContent = "Please enter exactly 4 digits.";
      return;
    }

    if (!localStorage.getItem(KEY)) {
      localStorage.setItem(KEY, pin);
      message.textContent = "PIN created successfully!";
    } else if (pin !== localStorage.getItem(KEY)) {
      message.textContent = "Incorrect PIN. Please try again.";
      input.value = "";
      return;
    }

    lock.remove();
    main.style.display = "";
  };

  input.addEventListener("keydown", event => {
    if (event.key === "Enter") button.click();
  });
})();
