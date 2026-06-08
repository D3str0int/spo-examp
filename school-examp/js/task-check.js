// Проверка ответов и переключение кнопки "Проверить" / "Скрыть ответ"
document.querySelectorAll('.check-btn').forEach(function(btn) {
  btn.addEventListener('click', function() {
    var card = this.closest('.problem-card');
    var input = card.querySelector('.answer-input');
    var resultSpan = card.querySelector('.result-msg');
    var solutionBlock = card.querySelector('.solution');

    // Если кнопка сейчас в режиме "Скрыть ответ" — просто скрываем решение
    if (this.dataset.state === 'shown') {
      if (solutionBlock) {
        solutionBlock.style.display = 'none';
        this.textContent = 'Проверить ответ';
        this.dataset.state = 'hidden';
        // Очищаем сообщение о результате
        if (resultSpan) {
          resultSpan.textContent = '';
          resultSpan.className = 'result-msg';
        }
        return;
      }
    }

    // --- Режим проверки ответа ---
    var answers = input.getAttribute('data-answer').split('|').map(function(s) {
      return s.trim().toLowerCase();
    });

    if (!input || !resultSpan) return;

    var userAnswer = input.value.trim().toLowerCase();

    /*if (userAnswer === '') {
      resultSpan.textContent = 'Ответ не предоставлен!';
      resultSpan.className = 'result-msg wrong';
      if (solutionBlock) {
        solutionBlock.style.display = 'block';
        this.textContent = 'Скрыть ответ';
        this.dataset.state = 'shown';
      }
      return;
    }*/

    /*if (answers.includes(userAnswer)) {
      resultSpan.textContent = '✅ Верно!';
      resultSpan.className = 'result-msg correct';
    } else {
      resultSpan.textContent = '❌ Неверно'
      resultSpan.className = 'result-msg wrong';
    }*/

    // Показываем решение, если оно есть, и меняем кнопку
    /*if (solutionBlock) {
      solutionBlock.style.display = 'block';
      this.textContent = 'Скрыть ответ';
      this.dataset.state = 'shown';
    }*/
  });
});

document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('.problem-card').forEach(card => {
    const btn = card.querySelector('.check-btn');  // ищем кнопку по старому классу
    const solution = card.querySelector('.solution');

    if (!btn || !solution) return;

    btn.addEventListener('click', () => {
      const isHidden = solution.style.display === 'none' || solution.style.display === '';
      if (isHidden) {
        solution.style.display = 'block';
        btn.textContent = 'Скрыть решение';
      } else {
        solution.style.display = 'none';
        btn.textContent = 'Показать решение';
      }
    });
  });
});
