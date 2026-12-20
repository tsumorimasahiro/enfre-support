'use strict';

const pages = [...document.querySelectorAll('section[lang]')];
const requested = new URLSearchParams(location.search).get('lang');
const device = navigator.language;
const fallback = /^ko/i.test(device) ? 'ko'
    : /^zh-(TW|HK|MO|Hant)/i.test(device) ? 'zh-Hant'
    : /^zh/i.test(device) ? 'zh-Hans' : 'ja';
const active = pages.find(page => page.lang === requested)
    || pages.find(page => page.lang === fallback);
for (const page of pages) page.hidden = page !== active;
document.documentElement.lang = active.lang;
document.title = active.dataset.title;
document.querySelector('.languages a[lang="' + active.lang + '"]').setAttribute('aria-current', 'true');

const questions = [...active.querySelectorAll('.question')];
const complete = active.querySelector('.complete');
questions.forEach((question, index) => {
    const next = question.querySelector('button');
    const answer = question.querySelector('details');
    answer.onchange = () => { next.disabled = !answer.querySelector(':checked'); };
    next.onclick = () => {
        if (!answer.open || !answer.querySelector(':checked')) return;
        question.hidden = true;
        const following = questions[index + 1] || complete;
        following.hidden = false;
        following.querySelector('summary,button').focus();
    };
});
if (complete) {
    complete.querySelector('button').onclick = () => {
        complete.hidden = true;
        for (const question of questions) {
            question.querySelector('details').open = false;
            question.querySelector('button').disabled = true;
            question.querySelectorAll('input').forEach(input => { input.checked = false; });
        }
        questions[0].hidden = false;
        questions[0].querySelector('summary').focus();
    };
}
