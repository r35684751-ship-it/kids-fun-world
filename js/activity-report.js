function downloadKidsReport() {
  const stars = localStorage.getItem("kidsFunWorldStars") || "0";

  let history = [];
  try {
    history = JSON.parse(localStorage.getItem("cartoonHistory") || "[]");
  } catch {}

  let screen = {};
  try {
    screen = JSON.parse(localStorage.getItem("kidsDailyScreenTime") || "{}");
  } catch {}

  const rows = [
    ["KIDS FUN WORLD - DAILY REPORT"],
    ["Date", new Date().toLocaleDateString()],
    ["Total Stars", stars],
    ["Screen Time", screen.seconds || 0],
    [],
    ["Recently Watched Content"],
    ["Title"]
  ];

  history.forEach(item => {
    rows.push([typeof item === "string" ? item : (item.title || item.name || "Watched content")]);
  });

  const csv = rows.map(row =>
    row.map(value => '"' + String(value).replace(/"/g, '""') + '"').join(",")
  ).join("\r\n");

  const blob = new Blob(["\uFEFF" + csv], {type:"text/csv;charset=utf-8"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "Kids-Fun-World-Activity-Report.csv";
  a.click();
  URL.revokeObjectURL(url);
}

if (location.pathname.endsWith("parent.html")) {
  function addDownloadButton() {
    if (document.getElementById("download-report")) return;

    const button = document.createElement("button");
    button.id = "download-report";
    button.textContent = "📥 Download Activity Report";
    button.style.cssText = "display:block;margin:20px auto;padding:15px 24px;border:0;border-radius:14px;background:#7657df;color:white;font-size:16px;font-weight:bold;cursor:pointer";
    button.onclick = downloadKidsReport;
    document.querySelector("main")?.appendChild(button);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", addDownloadButton);
  } else addDownloadButton();
}
