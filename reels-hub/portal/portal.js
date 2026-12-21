import { PORTAL_PASSWORD, VIDEO_DATE, SUPPORT_URL, BACKUP_URL, lessons, isLessonOpen, doors, isOpenByDate } from './lessons-data.js?v=20261221-open3';
const gate = document.getElementById('gate');
const app = document.getElementById('app');
const unlock = () => { gate.hidden = true; app.hidden = false; sessionStorage.setItem('reelsHubUnlocked', 'true'); };
document.getElementById('gate-form').addEventListener('submit', event => {
  event.preventDefault();
  const norm = v => v.trim().toLowerCase().replace(/[\u2010-\u2015\u2212\s]+/g, '-'); if (norm(document.getElementById('password').value) === norm(PORTAL_PASSWORD)) unlock();
  else document.getElementById('gate-error').hidden = false;
});
document.getElementById('lock-button').addEventListener('click', () => {
  sessionStorage.removeItem('reelsHubUnlocked'); gate.hidden = false; app.hidden = true;
  document.getElementById('password').value = ''; document.getElementById('gate-error').hidden = true;
});
if (sessionStorage.getItem('reelsHubUnlocked') === 'true') unlock();

document.querySelectorAll('[data-video-date]').forEach(el => { el.textContent = `Видео появится ${VIDEO_DATE}.`; });
function configuredLink(id, url, label) {
  try { const parsed = new URL(url); if (parsed.protocol !== 'https:') return;
    const old = document.getElementById(id); const link = document.createElement('a');
    link.id = id; link.className = old.className; link.target = old.target; link.rel = old.rel; link.href = parsed.href; link.textContent = label; old.replaceWith(link);
  } catch (_) {}
}
configuredLink('support-link', SUPPORT_URL, '✈ Закрытый чат хаба в Телеграме');
configuredLink('backup-link', BACKUP_URL, 'Скачать с Google Диска');

// Уроки открываются по датам (openDate в lessons-data.js, время московское). Закрытый урок = серая строка с датой.
const MONTHS=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
lessons.forEach(l => {
  if (isLessonOpen(l)) return;
  document.querySelectorAll(`.lessons a[href="${l.page.replace('./','')}"]`).forEach(a => {
    const [, m, d] = l.openDate.split('-').map(Number);
    const li = a.closest('li'); li.classList.add('locked');
    li.innerHTML = `<span class="locked-lesson">Урок ${l.num}: ${l.title}<small>Откроется ${d} ${MONTHS[m-1]}</small></span>`;
  });
});

doors.forEach(door => {
  const card = document.querySelector(`[data-door="${door.num}"]`);
  if (!card || !door.page || !isOpenByDate(door)) return;
  const link = document.createElement('a');
  link.className = card.className + ' door-open';
  link.href = door.page;
  link.append(...card.childNodes);
  link.querySelector('span').textContent = 'Открыть дверь →';
  card.replaceWith(link);
});
