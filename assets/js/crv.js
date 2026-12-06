const demo = document.querySelector("[data-crv-demo]");
const examples = {
  early: {
    stages: [["Certified", "certified"], ["Skipped", "skipped"]],
    outcome: "The fast check proves robustness. The cascade stops before running the stronger check.",
  },
  stronger: {
    stages: [["Inconclusive", "pending"], ["Certified", "certified"]],
    outcome: "The fast bound cannot certify this input. The tighter bound proves robustness.",
  },
  unresolved: {
    stages: [["Inconclusive", "pending"], ["Inconclusive", "pending"]],
    outcome: "Neither bound can certify the input. The cascade leaves its robustness unresolved.",
  },
};

if (demo) {
  const picker = demo.querySelector(".crv-case-picker");
  const stages = [...demo.querySelectorAll(".crv-stage")];
  const outcome = demo.querySelector(".crv-demo__outcome");

  picker.addEventListener("click", ({ target }) => {
    const button = target.closest("button[data-case]");
    if (!button) return;

    const example = examples[button.dataset.case];
    picker.querySelectorAll("button").forEach((choice) => {
      choice.setAttribute("aria-pressed", String(choice === button));
    });
    stages.forEach((stage, index) => {
      const [label, state] = example.stages[index];
      stage.dataset.state = state;
      stage.querySelector(".crv-stage__status").textContent = label;
    });
    outcome.textContent = example.outcome;
  });

  demo.dataset.ready = "";
}

const copy = document.querySelector(".crv-copy");
if (copy && navigator.clipboard) {
  const citation = document.querySelector("#crv-bibtex");
  const feedback = document.querySelector(".crv-copy-feedback");
  copy.hidden = false;
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(citation.textContent.trim());
      feedback.textContent = "BibTeX copied.";
    } catch {
      feedback.textContent = "Copy unavailable. Select the BibTeX text to copy it.";
    }
  });
}
