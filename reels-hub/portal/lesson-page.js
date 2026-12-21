import { VIDEO_DATE, lessons, isLessonOpen, doors, isOpenByDate } from './lessons-data.js?v=20261221-open3';
const here = './' + location.pathname.split('/').pop();
const lesson = lessons.find(item => item.page === here);
const door = doors.find(item => item.page === here);
if (sessionStorage.getItem('reelsHubUnlocked') !== 'true' ||
    (lesson && !isLessonOpen(lesson)) || (door && !isOpenByDate(door))) {
  location.replace('portal.html');
} else if (door) {
  document.body.hidden = false;
}
document.querySelectorAll('[data-video-date]').forEach(el => { el.textContent = `Видео появится ${VIDEO_DATE}.`; });
// Скринкасты: файл кладётся в files/screens/ под именем из data-file, и видео само появляется на месте плашки.
document.querySelectorAll('video[data-file]').forEach(v => {
  fetch(v.dataset.file, { method: 'HEAD' }).then(r => {
    if (r.ok && !r.headers.get("content-type")?.startsWith("text/html")) { v.src = v.dataset.file; v.closest('.screencast')?.classList.add('ready'); }
  }).catch(() => {});
});
