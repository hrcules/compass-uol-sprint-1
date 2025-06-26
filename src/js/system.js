export class SystemFactory {
    createSystem(type) {
        if (type == "guest") {
            return new GuestSystem();
        } else if (type == "admin") {
            return new AdminSystem();
        } else {
            throw new Error("This system does not exist or has not yet been implemented");
        }
    }
}

class GuestSystem {
    register(name, birthDate, tel, email) {
        let previousList = this.getAccounts();

        const existingUser = this._find(email);

        if (existingUser) {
            console.warn(`[GuestSystem] Someone already using this email: "${email}"`);
            return { error: true, message: "Esse email já está sendo usado." };
        }

        let data = JSON.stringify({
            name: name,
            email: email,
            tel: tel,
            birthDate: birthDate
        });

        previousList.push(data);

        localStorage.setItem("users", JSON.stringify(previousList));
        return { error: false };
    }

    getAccounts() {
        return JSON.parse(localStorage.getItem("users")) || new Array();
    }

    _find(email) {
        let previousList = this.getAccounts();
        const existingUser = previousList.find(user => JSON.parse(user).email == email);

        if (!existingUser) {
            return null;
        }

        return existingUser;
    }

}

class AdminSystem extends GuestSystem {
    constructor() {
        super()
    }

    delete(email) {
        if (!this._find(email)) {
            console.warn(`[AdminSystem] No account found for "${email}"`);
            return { error: true, message: `Nenhuma conta encontrada para o email "${email}"` };
        }

        let previousList = this.getAccounts();

        previousList = previousList.filter(user => JSON.parse(user).email != email);

        console.info(`[AdminSystem] Removing data from "${email}" account`);
        localStorage.setItem("users", JSON.stringify(previousList));
        return { error: false };
    }

    update(email, newData) {
        const existingUser = this._find(email);

        if (!existingUser) {
            console.warn(`[AdminSystem] No account found for "${email}"`);
            return { error: true, message: `Nenhuma conta encontrada para o email "${email}"` };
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
        return { error: false };
    }

}