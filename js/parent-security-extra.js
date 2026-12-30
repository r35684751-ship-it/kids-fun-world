(function () {
  if (!location.pathname.endsWith("parent.html")) return;

  const KEY = "kidsParentPin";
  const main = document.querySelector("main");
  const header = document.querySelector("header");
  if (!main || !header) return;

  const controls = document.createElement("div");
  controls.style.cssText = "display:flex;justify-content:center;gap:12px;flex-wrap:wrap;margin:15px";
  controls.innerHTML = `
    <button id="change-parent-pin" style="padding:12px 18px;border:0;border-radius:12px;background:#7657df;color:white;font-weight:bold">🔑 Change PIN</button>
    <button id="lock-parent-dashboard" style="padding:12px 18px;border:0;border-radius:12px;background:#e75d78;color:white;font-weight:bold">🔒 Lock Dashboard</button>
  `;
  header.appendChild(controls);

  document.getElementById("change-parent-pin").onclick = () => {
    const oldPin = prompt("Enter your current 4-digit PIN:");
    if (oldPin === null) return;

    if (oldPin !== localStorage.getItem(KEY)) {
      alert("Incorrect current PIN.");
      return;
    }

    const newPin = prompt("Enter your new 4-digit PIN:");
    if (newPin === null) return;

    if (!/^\d{4}$/.test(newPin)) {
      alert("PIN must contain exactly 4 digits.");
      return;
    }

    const confirmPin = prompt("Confirm your new PIN:");
    if (confirmPin !== newPin) {
      alert("PIN confirmation does not match.");
      return;
    }

    localStorage.setItem(KEY, newPin);
    alert("Parent PIN changed successfully!");
  };

  document.getElementById("lock-parent-dashboard").onclick = () => {
    location.reload();
  };
})();
