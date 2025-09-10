// ============ Menú responsive ============
window.myMenuFunction = function () {
  var i = document.getElementById("navMenu");
  if (!i) return;
  if (i.className === "nav-menu") {
    i.className += " responsive";
  } else {
    i.className = "nav-menu";
  }
};

// ============ Login / Registro y navegación ============
window.addEventListener("DOMContentLoaded", function () {
  // Botones del header
  const btnLogin = document.getElementById("loginBtn");
  const btnRegister = document.getElementById("registrarBtn");

  // Formularios (containers)
  const formLogin = document.getElementById("login");
  const formRegister = document.getElementById("registrar");

  // Botón "Ingresar" del formulario -> ir al catálogo
  const btnIngresar = document.getElementById("IngresarBtn");
  if (btnIngresar) {
    btnIngresar.addEventListener("click", function () {
      window.location.href = "pagprincipal.html";
    });
  }

  // ====== Restricción 18+ en registro (ESTO VA FUERA del click de Ingresar) ======
  const regForm  = document.getElementById("registerForm");
  const dobInput = document.getElementById("dob");
  const regMsg   = document.getElementById("regMsg");

  // Máxima fecha permitida: hoy - 18 años
  if (dobInput) {
    const today = new Date();
    today.setFullYear(today.getFullYear() - 18);
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    dobInput.max = `${yyyy}-${mm}-${dd}`;
  }

  function getAge(isoDateStr) {
    if (!isoDateStr) return 0;
    const b = new Date(isoDateStr);
    const t = new Date();
    let age = t.getFullYear() - b.getFullYear();
    const m = t.getMonth() - b.getMonth();
    if (m < 0 || (m === 0 && t.getDate() < b.getDate())) age--;
    return age;
  }

  if (regForm) {
    regForm.addEventListener("submit", function (e) {
      e.preventDefault();
      regMsg.textContent = "";

      const age = getAge(dobInput.value);
      if (age < 18) {
        regMsg.textContent = "Debes ser mayor de 18 años para registrarte.";
        regMsg.style.color = "#ff6b6b";
        dobInput.focus();
        return;
      }

      regMsg.textContent = "Registro correcto. ¡Bienvenida/o!";
      regMsg.style.color = "#39FF14";
      setTimeout(() => { window.location.href = "pagprincipal.html"; }, 1000);
     
    });
  }

  // Exponer funciones para los onclick del HTML
  window.login = function () {
    if (!formLogin || !formRegister || !btnLogin || !btnRegister) return;
    formLogin.style.left = "4px";
    formRegister.style.right = "-520px";
    btnLogin.className = "btn white-btn";
    btnRegister.className = "btn";
    formLogin.style.opacity = 1;
    formRegister.style.opacity = 0;
  };

  window.register = function () {
    if (!formLogin || !formRegister || !btnLogin || !btnRegister) return;
    formLogin.style.left = "-510px";
    formRegister.style.right = "5px";
    btnLogin.className = "btn";
    btnRegister.className = "btn white-btn";
    formLogin.style.opacity = 0;
    formRegister.style.opacity = 1;
  };
});