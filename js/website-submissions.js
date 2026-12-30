(async function () {
  "use strict";

  async function getClient() {
    for (let i = 0; i < 40; i++) {
      const client = window.db || window.KidsSupabaseClient;
      if (client && typeof client.from === "function") return client;
      await new Promise(resolve => setTimeout(resolve, 500));
    }
    return null;
  }

  const client = await getClient();
  if (!client) return;

  document.addEventListener("submit", async function (event) {
    const form = event.target;
    if (!(form instanceof HTMLFormElement)) return;

    if (form.dataset.submissionCaptured === "yes") return;
    form.dataset.submissionCaptured = "yes";

    try {
      const data = {};

      for (const [key, value] of new FormData(form).entries()) {
        if (/password|passwd|otp|secret|token|csrf/i.test(key)) continue;
        if (value instanceof File) continue;

        if (Object.prototype.hasOwnProperty.call(data, key)) {
          if (!Array.isArray(data[key])) data[key] = [data[key]];
          data[key].push(value);
        } else {
          data[key] = value;
        }
      }

      const entries = Object.entries(data);
      const findValue = pattern =>
        entries.find(([key]) => pattern.test(key))?.[1] || null;

      const record = {
        page_name: location.pathname,
        form_name: form.id || form.getAttribute("name") || "Website Form",
        user_name: findValue(/name|fullname/i),
        user_email: findValue(/email/i),
        form_data: data,
        source_url: location.href
      };

      const { error } = await client
        .from("website_submissions")
        .insert([record]);

      if (error) {
        console.error("Submission save failed:", error.message);
      }
    } catch (error) {
      console.error("Submission capture failed:", error);
    } finally {
      form.dataset.submissionCaptured = "no";
    }
  }, true);
})();
