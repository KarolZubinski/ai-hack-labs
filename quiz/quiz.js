const quizKey = 'ai-hack-labs.quiz.v2';
const emptyQuiz = () => ({ index: 0, answers: [], choice: null });

function loadQuiz() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(quizKey));
    if (saved && Number.isInteger(saved.index) && saved.index >= 0 && saved.index <= quizQuestions.length &&
        Array.isArray(saved.answers) && saved.answers.length <= quizQuestions.length &&
        (saved.answers.length === saved.index || saved.answers.length === saved.index + 1) &&
        saved.answers.every((n, i) => Number.isInteger(n) && n >= 0 && n < quizQuestions[i].options.length) &&
        (saved.choice === null || (Number.isInteger(saved.choice) && saved.choice >= 0 &&
          saved.choice < (quizQuestions[saved.index]?.options.length || 0)))) return saved;
  } catch {}
  return emptyQuiz();
}

let quizState = loadQuiz();

function saveQuiz() {
  try { sessionStorage.setItem(quizKey, JSON.stringify(quizState)); } catch {}
}

function showScore() {
  const missed = quizQuestions.filter((q, i) => quizState.answers[i] !== q.correct);
  const score = quizQuestions.length - missed.length;
  const basicScore = basicQuestions.filter((q, i) => quizState.answers[i] === q.correct).length;
  const summaries = [
    {"min":20,"text":"Komplet punktów. Przejdź do „Spraw do zbadania” i spróbuj uzasadnić własny werdykt konkretnym wpisem z dziennika."},
    {"min":17,"text":"Do pełnego wyniku brakuje niewiele. Wróć do wskazanych tematów i spróbuj wyjaśnić własnymi słowami, dlaczego poprawna odpowiedź pasuje do pytania."},
    {"min":13,"text":"Masz większość punktów. W lekcjach do powtórki prześledź po jednym przykładzie: kto zlecił zadanie, do czego miał dostęp i co rzeczywiście zrobiła aplikacja?"},
    {"min":7,"text":"Część pojęć już rozpoznajesz. Porównaj wyniki obu części poniżej. Jeśli trudniejsze były pojęcia, wróć do słownika; jeśli przykłady, wybierz jedną lekcję do powtórki i przeanalizuj jej dziennik."},
    {"min":0,"text":"Zacznij od słownika we „Wstępie”. Następnie przeczytaj przykład z zaproszeniem i wskaż, co napisał asystent oraz jaki zapis potwierdza wysyłkę. Potem podejdź do quizu jeszcze raz."},
  ];
  const summary = summaries.find(band => score >= band.min);
  const topicsToReview = new Set(missed.map(q => q.lesson));
  const links = Array.from(topicsToReview, id => {
    const intro = id === 'start';
    const label = intro ? 'Wstęp' : byId.get(id).polishTitle;
    return '<li><a class="inline" href="' + routeHref(intro ? '#start' : '#temat/' + id) + '">' + esc(label) + '</a></li>';
  }).join('');
  $('main').innerHTML = pageIntro + '<section class="box quiz-box"><h2 tabindex="-1" id="quiz-score">' +
    '<span>Wynik quizu</span> · ' + score + ' / ' + quizQuestions.length + '</h2>' +
    '<p class="quiz-summary">' + esc(summary.text) + '</p>' +
    '<ul class="quiz-breakdown"><li><span>Podstawowe pojęcia</span> · ' + basicScore + ' / ' + basicQuestions.length + '</li>' +
    '<li><span>Zastosowanie wiedzy</span> · ' + (score - basicScore) + ' / ' + (quizQuestions.length - basicQuestions.length) + '</li></ul>' +
    (missed.length ? '<h3>Lekcje do powtórki</h3><ul>' + links + '</ul>' :
      '<a class="inline" href="' + routeHref('#sprawy') + '">Sprawy do zbadania</a>') +
    '<div class="actions"><button type="button" class="btn" id="quiz-restart">Rozwiąż ponownie</button></div></section>';
  $('quiz-restart').onclick = () => {
    quizState = emptyQuiz();
    saveQuiz();
    renderPage();
    $('quiz-question').focus();
  };
}

function renderPage() {
  pageTitle('Quiz teoretyczny');
  renderNav('quiz');
  const {index, answers, choice} = quizState;
  if (index === quizQuestions.length) {
    showScore();
    return;
  }
  const q = quizQuestions[index];
  const graded = answers.length > index;
  const picked = graded ? answers[index] : choice;
  const correct = picked === q.correct;
  const options = q.options.map((label, n) =>
    '<label class="opt"><input required type="radio" name="choice" value="' + n + '"' +
    (n === picked ? ' checked' : '') + '><span>' + esc(label) + '</span></label>').join('');
  const feedback = '<section class="feedback' + (correct ? '' : ' retry') + '" tabindex="-1" id="quiz-feedback" aria-labelledby="quiz-verdict">' +
    '<h2 id="quiz-verdict">' + (correct ? 'Dobra odpowiedź' : 'Nie tym razem') + '</h2>' +
    (correct ? '' : '<p><strong>Poprawna odpowiedź:</strong> <span>' + esc(q.options[q.correct]) + '</span></p>') +
    '<p>' + esc(q.explanation) + '</p><div class="actions"><button type="button" class="btn" id="quiz-next">' +
    (index + 1 === quizQuestions.length ? 'Zobacz wynik' : 'Następne pytanie') + '</button></div></section>';
  $('main').innerHTML = pageIntro + '<div class="box quiz-box"><p class="caption"><span>Pytanie</span> ' +
    (index + 1) + ' / ' + quizQuestions.length + ' · <span>' + (index < basicQuestions.length ? 'Podstawowe pojęcia' : 'Zastosowanie wiedzy') +
    '</span></p><form id="quiz-form"><fieldset' + (graded ? ' disabled' : '') + '>' +
    '<legend id="quiz-question" tabindex="-1">' + esc(q.question) + '</legend><div class="optlist">' +
    options + '</div></fieldset>' + (graded ? '' : '<div class="actions"><button class="btn">Sprawdź odpowiedź</button></div>') +
    '</form>' + (graded ? feedback : '') + '</div>';
  if (graded) {
    $('quiz-next').onclick = () => {
      quizState.index++;
      quizState.choice = null;
      saveQuiz();
      renderPage();
      ($('quiz-question') || $('quiz-score')).focus();
    };
  } else {
    const form = $('quiz-form');
    form.onchange = () => {
      quizState.choice = Number(form.elements.choice.value);
      saveQuiz();
    };
    form.onsubmit = event => {
      event.preventDefault();
      if (!form.reportValidity() || answers.length !== index) return;
      answers.push(Number(form.elements.choice.value));
      quizState.choice = null;
      saveQuiz();
      renderPage();
      $('quiz-feedback').focus();
    };
  }
}
