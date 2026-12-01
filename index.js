import { inet_sup } from './inet_sup.js';

const sups = [
    new inet_sup('ООО «Свежий продукт»', 4.5, true, true),
    new inet_sup('ИП Иванов', 3.2, false, false),
];

sups.forEach((s) => s.show());
