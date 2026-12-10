export const PORTAL_PASSWORD='hlopushka-1512';
export const VIDEO_DATE = '15 декабря 2026';
export const SUPPORT_URL = 'https://t.me/+gVt1evf_JpYzZWM6';
// Запасная ссылка выдаётся покупателям вместе с доступом; заполнить до продаж.
export const BACKUP_URL = '';
export const lessons=[
{id:'l00',num:0,week:1,openDate:'2026-12-15',title:'Первый запуск',page:'./urok-00.html'},
{id:'l01',num:1,week:1,openDate:'2026-12-15',title:'Наговорили и ушли',summary:'Три дубля, план, три правки словами. На выходе рилс с вашим лицом.',page:'./urok-01.html'},
{id:'l02',num:2,week:2,openDate:'2026-12-15',title:'Ваш случай как кино',summary:'Фраза клиента становится сценой на пятнадцать секунд.',page:'./urok-02.html'},
{id:'l03',num:3,week:3,openDate:'2026-12-15',title:'Мультик, где слово играет',summary:'Персонаж с вашим характером и буквы, которые не стоят на месте.',page:'./urok-03.html'},
];
export function isLessonOpen(l){return new URLSearchParams(location.search).has('preview')||new Date(Date.now()+108e5).toISOString().slice(0,10)>=l.openDate}
// page:null = дверь ещё не собрана; вписать './dver-17.html', когда готова
export const doors=[
{num:1,openDate:'2026-12-17',day:'17 декабря',title:'Звук',summary:'Шлепок, лязг, печать. И тишина, она главная.',page:null},
{num:2,openDate:'2026-12-19',day:'19 декабря',title:'Бумага и пластилин',summary:'Перебивки руками, которых нет.',page:null},
{num:3,openDate:'2026-12-22',day:'22 декабря',title:'Режиссёр',summary:'Клод читает ваш сценарий и режет лишнее.',page:null},
{num:4,openDate:'2026-12-24',day:'24 декабря',title:'Ролик-открытка',summary:'Новогодний, для ваших клиентов. Без оленей.',page:null},
{num:5,openDate:'2026-12-26',day:'26 декабря',title:'Ваш герой и пакет v2',summary:'Герой для ваших роликов и новая версия пакета.',page:null},
];
