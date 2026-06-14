export class Titanic {
    constructor(separator) {
        this.separator = separator;
        this._totalFares = 0;
        this._faresByClass = {};
        this._totalSurvived = {};
        this._survivedByGender = {};
        this._survivedChildren = {};
    }

    addRow(line) {
        const cells = line.split(this.separator);
        this._addFare(cells);
        this._addFareByClass(cells);
        this._addSurvived(cells);
        this._addSurvivedByGender(cells);
        this._addSurvivedChild(cells);
    }

    _addFare(cells) {
        const fare = +cells[9];
        if (!isNaN(fare)) {
            this._totalFares += fare;
        }
    }

    get totalFares() {
        return this._totalFares;
    }

    _addFareByClass(cells) {
        const fare = +cells[9];
        if (isNaN(fare)) return;
        const key = cells[2];
        if (!this._faresByClass[key]) {
            this._faresByClass[key] = {sum: 0, count: 0};
        }
        this._faresByClass[key].sum += fare;
        this._faresByClass[key].count++
    }

    get avgFaresByClasses() {
        const res = {};
        for (const key in this._faresByClass) {
            const {sum, count} = this._faresByClass[key];
            res[key] = +(sum/count).toFixed(2);
        }
        return res;
    }

    _addSurvived(cells) {
        const key = +cells[1] ? 'Survived' : 'Non Survived';
        this._totalSurvived[key] = (this._totalSurvived[key] ?? 0) + 1;
    }

    get totalSurvived() {
        return this._totalSurvived;
    }

    _addSurvivedByGender(cells) {
        const key = this._survivedGender(cells[4],cells[1]);
        this._survivedByGender[key] = (this._survivedByGender[key] ?? 0) + 1;
    }

    _survivedGender(gender, survived) {
        survived = +survived ? 'Survived' : 'Non Survived';
        return gender + ' ' + survived;
    }

    get totalSurvivedByGender() {
        return this._survivedByGender;
    }

    _addSurvivedChild(cells) {
        if(cells[5] && cells[5] < 18) {
            const key = +cells[1] ? 'Children Survived' : 'Children Non Survived';
            this._survivedChildren[key] = (this._survivedChildren[key] ?? 0) + 1;
        }
    }

    get totalSurvivedChildren() {
        return this._survivedChildren;
    }



}

