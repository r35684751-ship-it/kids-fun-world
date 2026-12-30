(function () {
  if (!location.pathname.endsWith("parent.html")) return;

  const KEY = "kidsParentPin";
  const main = document.querySelector("main");
  const header = document.querySelector("header");
  if (!main || !header) return;

  main.style.display = "none";

  const lock = document.createElement("section");
  lock.style.cssText = "max-width:420px;margin:35px auto;padding:25px;background:white;border-radius:22px;text-align:center;box-shadow:0 8px 25px #0002;color:#29345b";
  lock.innerHTML = `
    <div style="font-size:48px">🔐</div>
    <h2>Parent Security</h2>
    <p id="auth-message">Create your 4-digit Parent PIN.</p>
    <input id="auth-pin" type="password" maxlength="4" inputmode="numeric" placeholder="4-digit PIN" style="padding:14px;width:90%;font-size:22px;text-align:center;letter-spacing:8px;border:2px solid #ddd;border-radius:12px">
    <br><br>
    <button id="auth-submit" style="padding:13px 25px;background:#7657df;color:white;border:0;border-radius:12px;font-weight:bold">Continue</button>
  `;
  header.after(lock);

  const input = lock.querySelector("#auth-pin");
  const message = lock.querySelector("#auth-message");
  const submit = lock.querySelector("#auth-submit");

  function showLock(firstTime = false) {
    main.style.display = "none";
    lock.style.display = "block";
    input.value = "";
    message.textContent = firstTime
      ? "Create your 4-digit Parent PIN."
      : "Enter your Parent PIN.";
    submit.textContent = firstTime ? "Create PIN" : "Unlock Dashboard";
  }

  function unlock() {
    lock.style.display = "none";
    main.style.display = "";
    if (!document.getElementById("parent-auth-controls")) {
      const controls = document.createElement("div");
      controls.id = "parent-auth-controls";
      controls.style.cssText = "display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin:15px";
      controls.innerHTML = `
        <button id="auth-change" style="padding:11px;border:0;border-radius:10px;background:#7657df;color:white">🔑 Change PIN</button>
        <button id="auth-lock" style="padding:11px;border:0;border-radius:10px;background:#e75d78;color:white">🔒 Lock Dashboard</button>
      `;
      header.appendChild(controls);

      document.getElementById("auth-change").onclick = () => {
        const oldPin = prompt("Enter current PIN:");
        if (oldPin === null) return;
        if (oldPin !== localStorage.getItem(KEY)) {
          alert("Incorrect current PIN.");
          return;
        }
        const newPin = prompt("Enter new 4-digit PIN:");
        if (newPin === null) return;
        if (!/^\d{4}$/.test(newPin)) {
          alert("PIN must contain exactly 4 digits.");
          return;
        }
        if (prompt("Confirm new PIN:") !== newPin) {
          alert("PIN confirmation does not match.");
          return;
        }
        localStorage.setItem(KEY, newPin);
        alert("PIN changed successfully!");
      };

      document.getElementById("auth-lock").onclick = () => {
        controls.remove();
        showLock(false);
      };
    }
  }

  submit.onclick = () => {
    const pin = input.value.trim();
    if (!/^\d{4}$/.test(pin)) {
      message.textContent = "Please enter exactly 4 digits.";
      return;
    }
    const saved = localStorage.getItem(KEY);
    if (!saved) {
      localStorage.setItem(KEY, pin);
      unlock();
    } else if (pin === saved) {
      unlock();
    } else {
      message.textContent = "Incorrect PIN. Try again.";
      input.value = "";
    }
  };

  input.addEventListener("keydown", e => {
    if (e.key === "Enter") submit.click();
  });

  showLock(!localStorage.getItem(KEY));
})();
