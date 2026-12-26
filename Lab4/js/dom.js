
{
  const form = document.querySelector(".login-form");
  const message = document.querySelector("#login-message");

  if (form && message) {
    const loginInput = document.querySelector("#login");
    const pwdInput = document.querySelector("#pwd");

    form.noValidate = true;

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const login = loginInput.value;
      const password = pwdInput.value;
      const text = validateLogin(login, password);
      message.textContent = text;
      const isSuccess = text === "Добро пожаловать!";
      message.classList.toggle("message--success", isSuccess);
      message.classList.toggle("message--error", !isSuccess);
      loginInput.classList.toggle("input--error", login === "");
      pwdInput.classList.toggle("input--error", password === "");
    });
  }
}

{
  const tabButtons = document.querySelectorAll(".tab-button");
  const tabPanels = document.querySelectorAll(".tab-panel");

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabButtons.forEach((b) => b.classList.remove("is-active"));
      tabPanels.forEach((p) => p.classList.add("is-hidden"));

      btn.classList.add("is-active");
      document.querySelector(btn.dataset.target).classList.remove("is-hidden");
    });
  });
}

{
  const list = document.querySelector("#grades-list");

  if (list) {
    grades.forEach((g) => {
      const item = document.createElement("li");
      item.textContent = `${g.subject} — ${g.grade}`;
      list.appendChild(item);
    });
  }
}
