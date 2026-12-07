// The tutorial flow: four steps on one page, one shown at a time.
requireSignIn();

let currentStep = 1;
let microphoneGranted = false;

const TOTAL_STEPS = 4;

function showStep(step) {
  currentStep = step;
  document.querySelectorAll('.step').forEach((section) => {
    section.hidden = Number(section.dataset.step) !== step;
  });
  document.querySelector('[data-testid="step-counter"]').textContent = `Step ${step} of ${TOTAL_STEPS}`;
}

// The Interview Type rule from TC-010 to TC-013:
// a job title must be there, and it has to contain letters.
function validateInterviewType(value) {
  const text = value.trim();
  if (!text) return 'Interview Type is required.';
  if (!/[a-z]{2,}/i.test(text)) {
    return 'Enter the role you are preparing for, for example Software Tester.';
  }
  return null;
}

function showError(id, message) {
  const box = document.querySelector(id);
  box.textContent = message;
  box.hidden = false;
}

function clearError(id) {
  const box = document.querySelector(id);
  box.hidden = true;
  box.textContent = '';
}

document.addEventListener('click', async (event) => {
  const button = event.target.closest('button');
  if (!button) return;

  if (button.id === 'allow-microphone') {
    const status = document.querySelector('[data-testid="microphone-status"]');
    status.textContent = 'Requesting permission...';
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach((track) => track.stop());
      microphoneGranted = true;
      status.textContent = 'Microphone access granted';
      clearError('#microphone-error');
    } catch {
      microphoneGranted = false;
      status.textContent = 'Microphone permission was blocked by the browser';
    }
    return;
  }

  if (button.dataset.action !== 'next') return;

  if (currentStep === 3) {
    const field = document.querySelector('#interview-type');
    const problem = validateInterviewType(field.value);
    if (problem) {
      showError('#interview-type-error', problem);
      return;
    }
    clearError('#interview-type-error');
    showStep(4);
    return;
  }

  if (currentStep === 4) {
    if (!microphoneGranted) {
      showError('#microphone-error', 'Microphone access is required before you can continue.');
      return;
    }
    clearError('#microphone-error');
    sessionStorage.setItem('im-tutorial-complete', '1');
    window.location.href = 'dashboard.html';
    return;
  }

  showStep(currentStep + 1);
});
