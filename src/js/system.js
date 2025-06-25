class BaseSystem {
    register() {
        throw new Error("This must be overridden");
    }
    update() {
        throw new Error("This must be overridden");
    }
    delete() {
        throw new Error("This must be overridden");
    }
}

export class AdminSystem extends BaseSystem {
    constructor() {
        super()
    }

    register(name, birthDate, tel, email) {
        let previousList  = this.getAccounts();
        
        const existingUser = this._find(email);

        if (existingUser) {
            console.warn(`[AdminSystem] Someone already using this email: "${email}"`);
            return {error: true, message: "Esse email já está sendo usado."};
        }

        let data = JSON.stringify({
            name: name,
            email: email,
            tel: tel,
            birthDate: birthDate
        });
        
        previousList.push(data);

        localStorage.setItem("users", JSON.stringify(previousList));
        return {error: false};
    }

    delete(email) {
        if (!this._find(email)) {
            console.warn(`[AdminSystem] No account found for "${email}"`);
            return {error: true, message: `Nenhuma conta encontrada para o email "${email}"`};
        }

        let previousList  = this.getAccounts();

        previousList = previousList.filter(user => JSON.parse(user).email != email);

        console.info(`[AdminSystem] Removing data from "${email}" account`);
        localStorage.setItem("users", JSON.stringify(previousList));
        return {error: false};
    }

    update(email, newData) {
        const existingUser = this._find(email);
        
        if (!existingUser) {
            console.warn(`[AdminSystem] No account found for "${email}"`);
            return {error: true, message: `Nenhuma conta encontrada para o email "${email}"`};
        }
        
        const accounts = this.getAccounts();
        const userIndex = accounts.findIndex(acc => JSON.parse(acc).email == email);

        accounts[userIndex] = JSON.stringify({
            name: newData.name,
            email: email,
            tel: newData.tel,
            birthDate: newData.birthDate
        });

        console.info(`[AdminSystem] Data from "${email}" account has been updated`);
        localStorage.setItem("users", JSON.stringify(accounts));
        return {error: false};
    }

    getAccounts() {
        return JSON.parse(localStorage.getItem("users")) || new Array();
    }

    _find(email) {
        let previousList  = this.getAccounts();
        const existingUser = previousList.find(user => JSON.parse(user).email == email);

        if (!existingUser) {
            return null;
        }
        
        return existingUser;
    }

}