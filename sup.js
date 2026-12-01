export class sup {
    /**
     * @param {string}  nm     
     * @param {number}  rate   
     * @param {boolean} is_act 
     */
    constructor(nm, rate, is_act) {
        this._nm = nm;
        this._rate = rate;
        this._is_act = is_act;
    }

    get nm() { return this._nm; }
    get rate() { return this._rate; }
    get is_act() { return this._is_act; }

    set nm(val) { this._nm = val; }
    set rate(val) { this._rate = val; }
    set is_act(val) { this._is_act = val; }

    /**
     * @returns {number} 
     */
    #inc_rate() {
        if (this._rate < 5) this._rate = Math.min(5, this._rate + 1);
        return this._rate;
    }

    up_rate() {
        return this.#inc_rate();
    }


    show() {
        console.log(`Поставщик -> nm: ${this._nm}, rate: ${this._rate}, is_act: ${this._is_act}`);
    }

    delete() {
        for (const k of Object.keys(this)) delete this[k];
        console.log('Экземпляр удалён: доступ через this недоступен.');
    }

    copy() {
        return this;
    }

    static clone(src) {
        return new sup(src.nm, src.rate, src.is_act);
    }
}
