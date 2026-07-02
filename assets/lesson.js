document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", async () => {
    const target = document.querySelector(button.dataset.copy);
    if (!target) return;

    const text = target.innerText.trim();
    const copyWithFallback = () => {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
    };

    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(text);
      } else {
        copyWithFallback();
      }
    } catch {
      copyWithFallback();
    }

    const original = button.innerHTML;
    button.innerHTML = '<i class="fa-solid fa-check me-1"></i>Copiato';
    setTimeout(() => {
      button.innerHTML = original;
    }, 1300);
  });
});

document.querySelectorAll(".quiz-option").forEach((option) => {
  option.addEventListener("click", () => {
    const group = option.closest("[data-quiz]");
    if (!group) return;

    group.querySelectorAll(".quiz-option").forEach((item) => {
      item.classList.remove("correct", "wrong");
    });

    option.classList.add(option.dataset.correct === "true" ? "correct" : "wrong");
    const correct = group.querySelector('[data-correct="true"]');
    if (correct) correct.classList.add("correct");
  });
});

document.querySelectorAll(".exercise-head").forEach((head) => {
  head.addEventListener("click", () => {
    head.closest(".exercise-item")?.classList.toggle("open");
  });
});
