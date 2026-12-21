export const PORTAL_PASSWORD='hlopushka-1512';
export const VIDEO_DATE = '15 декабря 2026';
export const SUPPORT_URL = 'https://t.me/+gVt1evf_JpYzZWM6';
// Запасная ссылка выдаётся покупателям вместе с доступом; заполнить до продаж.
export const BACKUP_URL = '';
export const lessons=[
{id:'l00',num:0,week:1,openDate:'2026-12-01',title:'Первый запуск',page:'./urok-00.html'},
{id:'l01',num:1,week:1,openDate:'2026-12-01',title:'Наговорили и ушли',summary:'Запишите три дубля, посмотрите план и попросите о трёх правках. Получится рилс с вашим лицом.',page:'./urok-01.html'},
{id:'l02',num:2,week:2,openDate:'2026-12-01',title:'Ваш случай как кино',summary:'Возьмём одну фразу клиента и снимем по ней сцену на пятнадцать секунд.',page:'./urok-02.html'},
{id:'l03',num:3,week:3,openDate:'2026-12-01',title:'Мультик, где слово играет',summary:'Нарисуем героя с вашим характером и оживим слова.',page:'./urok-03.html'},
];
export function isOpenByDate(item) {
  return new Date(Date.now() + 3 * 3600000).toISOString().slice(0, 10) >= item.openDate;
}
export function isLessonOpen(l){return new URLSearchParams(location.search).has('preview')||isOpenByDate(l)}
// page:null = дверь ещё не собрана; вписать './dver-17.html', когда готова
export const doors=[
{num:1,openDate:'2026-12-17',day:'17 декабря',title:'Звук',summary:'Послушаем, как меняют сцену шлепок, лязг, стук печати и пауза.',page:'./dver-01.html'},
{num:2,openDate:'2026-12-19',day:'19 декабря',title:'День ваших вопросов',summary:'Собираем, где вы застряли, и отвечаем в закрытом чате.',page:null},
{num:3,openDate:'2026-12-21',day:'21 декабря',title:'Режиссёр',summary:'Сократите сценарий, соберите карту героя и поставьте три плана своего фильма.',page:'./dver-03.html'},
{num:4,openDate:'2026-12-24',day:'24 декабря',title:'Разбор ваших роликов',summary:'Присылаете ролик в чат, Ира даёт правки.',page:null},
{num:5,openDate:'2026-12-26',day:'26 декабря',title:'Ваш герой и пакет v2',summary:'Герой для ваших роликов, бумага и пластилин внутри, новая версия пакета.',page:null},
];
