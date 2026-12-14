import { PORTAL_PASSWORD, VIDEO_DATE, SUPPORT_URL, BACKUP_URL } from './lessons-data.js';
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
    link.id = id; link.href = parsed.href; link.textContent = label; old.replaceWith(link);
  } catch (_) {}
}
configuredLink('support-link', SUPPORT_URL, 'Рилс Хаб: закрытый чат');
configuredLink('backup-link', BACKUP_URL, 'Скачать с Google Диска');
