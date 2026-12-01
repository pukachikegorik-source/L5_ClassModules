import { sup } from './sup.js';

export class inet_sup extends sup {
    /**
     * @param {string}  nm      
     * @param {number}  rate    
     * @param {boolean} is_act 
     * @param {boolean} has_del 
     */
    constructor(nm, rate, is_act, has_del) {
        super(nm, rate, is_act);
        this._has_del = has_del;
    }

    get has_del() { return this._has_del; }
    set has_del(val) { this._has_del = val; }

    show() {
        console.log(
            `Интернет-поставщик -> nm: ${this._nm}, rate: ${this._rate}, ` +
            `is_act: ${this._is_act}, has_del: ${this._has_del}`
        );
    }

    static clone(src) {
        return new inet_sup(src.nm, src.rate, src.is_act, src.has_del);
    }
}
