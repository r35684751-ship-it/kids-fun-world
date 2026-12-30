(function () {
  const box = document.createElement("section");
  box.className = "supabase-auth-box";
  box.innerHTML = `
    <h2>🔐 Parent Account</h2>
    <p>Create your parent account or sign in to sync data securely.</p>
    <input id="parentEmail" type="email" placeholder="Parent email" autocomplete="email">
    <input id="parentPassword" type="password" placeholder="Password (minimum 6 characters)" autocomplete="current-password">
    <div style="text-align:center">
      <button id="parentSignup">Create Account</button>
      <button id="parentLogin">Login</button>
      <button id="parentLogout" class="logout" hidden>Logout</button>
    </div>
    <p id="supabaseAuthStatus" role="status">Connecting to Supabase...</p>
  `;
  document.body.prepend(box);

  const status = document.getElementById("supabaseAuthStatus");
  const email = document.getElementById("parentEmail");
  const password = document.getElementById("parentPassword");
  const signup = document.getElementById("parentSignup");
  const login = document.getElementById("parentLogin");
  const logout = document.getElementById("parentLogout");

  function message(text) {
    status.textContent = text;
  }

  function showSession(session) {
    if (session?.user) {
      message("✅ Logged in: " + session.user.email);
      signup.hidden = true;
      login.hidden = true;
      email.hidden = true;
      password.hidden = true;
      logout.hidden = false;
    } else {
      message("Please create an account or login.");
      signup.hidden = false;
      login.hidden = false;
      email.hidden = false;
      password.hidden = false;
      logout.hidden = true;
    }
  }

  async function start() {
    if (!window.supabase) {
      message("Supabase SDK did not load. Check your internet connection.");
      return;
    }

    const client = window.supabase.createClient(
      "https://mepbllncjxqkwgvtlvmg.supabase.co",
      "sb_publishable_8DlcXuOAe_yLZOjV_qaNGQ_SNqNPxmU"
    );

    window.KidsSupabaseClient = client;

    const { data, error } = await client.auth.getSession();
    if (error) message(error.message);
    else showSession(data.session);

    client.auth.onAuthStateChange((_event, session) => {
      showSession(session);
    });

    signup.onclick = async () => {
      const e = email.value.trim();
      const p = password.value;
      if (!e || p.length < 6) {
        message("Enter a valid email and password of at least 6 characters.");
        return;
      }

      signup.disabled = true;
      const { data, error } = await client.auth.signUp({
        email:e,
        password:p
      });
      signup.disabled = false;

      if (error) message(error.message);
      else if (data.session) message("✅ Account created and logged in!");
      else message("Account created. Check your email to confirm, then login.");
    };

    login.onclick = async () => {
      const e = email.value.trim();
      const p = password.value;
      if (!e || !p) {
        message("Enter your email and password.");
        return;
      }

      login.disabled = true;
      const { error } = await client.auth.signInWithPassword({
        email:e,
        password:p
      });
      login.disabled = false;

      if (error) message(error.message);
    };

    logout.onclick = async () => {
      const { error } = await client.auth.signOut();
      if (error) message(error.message);
      else message("Logged out successfully.");
    };
  }

  start().catch(error => message("Connection error: " + error.message));
})();
