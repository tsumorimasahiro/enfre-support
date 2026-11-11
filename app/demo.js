(() => {
  'use strict';
  const demo = document.querySelector('.demo');
  if (!demo) return;
  const questions = [...demo.querySelectorAll('.demo-question')];
  const progress = document.getElementById('demo-progress');
  const bar = document.getElementById('progress-bar');
  const complete = demo.querySelector('.demo-complete');
  let current = 0;

  function showQuestion(index, moveFocus) {
    current = index;
    complete.hidden = true;
    questions.forEach((question, i) => { question.hidden = i !== index; });
    progress.textContent = `例題 ${index + 1} / ${questions.length}`;
    bar.style.width = `${index / questions.length * 100}%`;
    if (moveFocus) questions[index].querySelector('h3').focus();
  }

  questions.forEach((question, index) => {
    const answer = question.querySelector('details');
    const interaction = question.querySelector('.demo-interaction');
    const next = question.querySelector('.demo-next');
    const ratingInputs = [...question.querySelectorAll('input[type="radio"]')];

    answer.addEventListener('toggle', () => {
      question.querySelector('.answer-label').textContent = answer.open ? '答えを隠す' : '答えを見る';
      interaction.hidden = !answer.open;
    });

    ratingInputs.forEach(input => input.addEventListener('change', () => {
      next.disabled = !ratingInputs.some(rating => rating.checked);
    }));

    next.addEventListener('click', () => {
      if (index !== current || !answer.open || !ratingInputs.some(rating => rating.checked)) return;
      if (index < questions.length - 1) {
        showQuestion(index + 1, true);
      } else {
        questions.forEach(item => { item.hidden = true; });
        complete.hidden = false;
        progress.textContent = `${questions.length}問 完了`;
        bar.style.width = '100%';
        complete.querySelector('h3').focus();
      }
    });
  });

  demo.querySelector('.restart').addEventListener('click', () => {
    questions.forEach(question => {
      question.querySelector('details').open = false;
      question.querySelector('.answer-label').textContent = '答えを見る';
      question.querySelector('.demo-interaction').hidden = true;
      question.querySelectorAll('input[type="radio"]').forEach(input => { input.checked = false; });
      question.querySelector('.demo-next').disabled = true;
    });
    showQuestion(0, true);
  });

  demo.classList.add('is-enhanced');
  showQuestion(0, false);
})();
