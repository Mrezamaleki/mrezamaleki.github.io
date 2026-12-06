const comparison = document.querySelector("[data-crv-bounds]");
if (comparison) {
  const picker = comparison.querySelector(".crv-bound__picker");
  const choices = picker.querySelectorAll("[data-bound-choice]");
  const status = comparison.querySelector(".crv-bound__status");
  const reason = comparison.querySelector(".crv-bound__reason");
  const verdicts = {
    all: [status.textContent, reason.textContent],
    v1: ["Inconclusive", "The dashed bound extends into the hatched regions outside class 8. It cannot certify this input."],
    v2: ["Certified robust", "The elliptical bound encloses all reachable outputs and stays within class 8."],
    v3: ["Certified robust", "The polygonal bound encloses all reachable outputs and stays within class 8."],
  };

  picker.addEventListener("click", ({ target }) => {
    const choice = target.closest("[data-bound-choice]");
    if (!choice || choice.dataset.boundChoice === comparison.dataset.bound) return;

    const verifier = choice.dataset.boundChoice;
    const [headline, detail] = verdicts[verifier];
    comparison.dataset.bound = verifier;
    choices.forEach((button) => {
      button.setAttribute("aria-pressed", String(button === choice));
    });
    status.textContent = headline;
    reason.textContent = detail;
  });

  picker.hidden = false;
}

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
