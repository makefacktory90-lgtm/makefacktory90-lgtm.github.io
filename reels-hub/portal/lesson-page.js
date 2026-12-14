import { VIDEO_DATE, lessons, isLessonOpen } from './lessons-data.js';
{ const here = location.pathname.split('/').pop(); const l = lessons.find(x => x.page.replace('./','') === here); if (l && !isLessonOpen(l)) location.replace('portal.html'); }
if (sessionStorage.getItem('reelsHubUnlocked') !== 'true') location.replace('portal.html');
document.querySelectorAll('[data-video-date]').forEach(el => { el.textContent = `Видео появится ${VIDEO_DATE}.`; });
// Скринкасты: файл кладётся в files/screens/ под именем из data-file, и видео само появляется на месте плашки.
document.querySelectorAll('video[data-file]').forEach(v => {
  fetch(v.dataset.file, { method: 'HEAD' }).then(r => {
    if (r.ok && !r.headers.get("content-type")?.startsWith("text/html")) { v.src = v.dataset.file; v.closest('.screencast')?.classList.add('ready'); }
  }).catch(() => {});
});
