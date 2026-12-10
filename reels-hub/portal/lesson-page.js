import { VIDEO_DATE } from './lessons-data.js';
if (sessionStorage.getItem('reelsHubUnlocked') !== 'true') location.replace('portal.html');
document.querySelectorAll('[data-video-date]').forEach(el => { el.textContent = `Видео появится ${VIDEO_DATE}.`; });
