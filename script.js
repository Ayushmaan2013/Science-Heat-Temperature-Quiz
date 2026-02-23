const correctAnswers = {
  q1: ['Temperature difference causes heat flow'],
  q2: ['Celsius'],
  q3: ['Mercury','Alcohol'],
  q4: ['insu'],
  q5: ['Heat is energy in transfer'],
  q6: ['Conduction','Convection','Radiation'],
  q7: ['Conduction from soup to spoon'],
  q8: ['Warm rises cool sinks']
};

const feedbackTexts = {
  q1: {
    'Temperature difference causes heat flow': 'Correct: Heat flows hot to cold by conduction.',
    'Heat is energy transferred due to temperature difference': 'Not the best choice here: the question asks the direct cause in this situation.',
    'Tea temperature is heat': 'Incorrect: Temperature and heat are different.'
  },
  q2: {
    'Celsius': 'Correct: This chapter treats Celsius as the common scale.',
    'Fahrenheit': 'Incorrect for this quiz context.',
    'Kelvin': 'Incorrect: Kelvin is mostly for scientific use.'
  },
  q3: {
    'Mercury': 'Correct: Common thermometer used due to wide scale range',
    'Alcohol': 'Correct: Also used in lab thermometers. For measuring frezzing temperatures',
    'Plastic': 'Incorrect.'
  },
  q4: {
    'cond': 'Incorrect: A conductor handle can burn your hand.',
    'insu': 'Correct: Plastic is an insulator.',
    'Dig': 'Incorrect: The reason is heat safety, not style.(We can also say sometimes for style...)'
  },
  q5: {
    'Heat is energy in transfer': 'Correct: Heat is energy transfer.',
    'Heat is temperature': 'Incorrect: Temperature is only a measure.'
  },
  q6: {
    'Conduction': 'Correct: Heat passes through the pot.',
    'Convection': 'Correct: Water circulates inside the pot.',
    'Radiation': 'Correct: Flame also transfers heat by radiation.',
    'Reflection': 'Incorrect: Not a main heat-transfer mode here.'
  },
  q7: {
    'Conduction from soup to spoon': 'Correct: Heat travels through the metal spoon.',
    'Spoon creates heat by itself': 'Incorrect: Spoon receives heat; it does not create it.',
    'Only radiation heats handle': 'Incorrect: Main process is conduction.'
  },
  q8: {
    'Warm rises cool sinks': 'Correct: This is convection.',
    'Cool rises warm sinks': 'Incorrect: It is the opposite.',
    'No air movement': 'Incorrect: Convection needs air movement.'
  }
};

const questionExplanations = {
  q1: 'Heat moves from the hot cup to the cooler hand by conduction.',
  q2: 'Celsius is the expected common scale in this quiz.',
  q3: 'Mercury and alcohol are used as thermometric liquids.',
  q4: 'Plastic insulates and reduces heat transfer to your hand.',
  q5: 'Heat is transfer of energy, not temperature itself.',
  q6: 'Pot heating shows conduction, convection, and radiation together.',
  q7: 'Hot soup heats the spoon; heat then moves along the metal.',
  q8: 'Warm air rises and cool air sinks, making convection current.'
};

document.addEventListener('DOMContentLoaded', () => {
  initOptionButtons();
});

function initOptionButtons() {
  const inputs = document.querySelectorAll('.option input[type="checkbox"]');
  inputs.forEach((input) => {
    const optionEl = input.closest('.option');
    if (!optionEl) return;

    optionEl.classList.toggle('selected', input.checked);
    input.addEventListener('change', () => {
      optionEl.classList.toggle('selected', input.checked);
    });
  });
}

function checkAnswer(q) {

  const checkboxes = document.querySelectorAll(`input[name="${q}"]`);
  let selected = Array.from(checkboxes)
                      .filter(cb => cb.checked)
                      .map(cb => cb.value);

  if (selected.length === 0) {
    alert("Please select an answer before submitting!");
    return;
  }

  const lines = [];

  selected.forEach(value => {
    lines.push(`<div class="feedback-line">${feedbackTexts[q][value]}</div>`);
  });

  const correct = correctAnswers[q].slice().sort();
  const user = selected.slice().sort();

  if (JSON.stringify(correct) === JSON.stringify(user)) {
    lines.push('<div class="feedback-final"><b>Final: Completely Correct.</b></div>');
    lines.push(`<div class="feedback-explain">Why: ${questionExplanations[q]}</div>`);
  } else {
    lines.push('<div class="feedback-final"><b>Final: Not Fully Correct.</b></div>');
    lines.push(`<div class="feedback-answer">Correct answer(s): ${correct.join(", ")}</div>`);
    lines.push(`<div class="feedback-explain">Why: ${questionExplanations[q]}</div>`);
  }

  document.getElementById('feedback-' + q).innerHTML = lines.join('');
}

let currentlyOpen = null;

function toggleAnswer(id, btn) {

  const el = document.getElementById(id);

  // Close previously opened answer
  if (currentlyOpen && currentlyOpen !== id) {
    const prevEl = document.getElementById(currentlyOpen);
    prevEl.style.display = "none";

    const prevBtn = document.querySelector(`button[onclick="toggleAnswer('${currentlyOpen}', this)"]`);
    if (prevBtn) prevBtn.textContent = "Show Answer";
  }

  if (el.style.display === "none") {
    el.style.display = "block";
    btn.textContent = "Hide Answer";
    currentlyOpen = id;
  } else {
    el.style.display = "none";
    btn.textContent = "Show Answer";
    currentlyOpen = null;
  }
}

function showAnswerIfBlank(answerId, inputId, noteId, btn) {
  const answerEl = document.getElementById(answerId);
  const inputEl = document.getElementById(inputId);
  const noteEl = document.getElementById(noteId);

  if (!answerEl || !inputEl || !noteEl) return;

  if (answerEl.style.display === 'none' || answerEl.style.display === '') {
    answerEl.style.display = 'block';
    noteEl.textContent = inputEl.value.trim() !== '' ? 'Compare your answer with the model answer below.' : '';
    btn.textContent = 'Hide Answer';
  } else {
    answerEl.style.display = 'none';
    noteEl.textContent = '';
    btn.textContent = 'Show Answer';
  }
}
