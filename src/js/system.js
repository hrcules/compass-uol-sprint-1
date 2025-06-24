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
        if (localStorage.getItem(email)) {
            console.warn(`[AdminSystem] Someone already using this email: "${email}"`);
            return;
        }

        let data = JSON.stringify({
            name: name,
            email: email,
            tel: tel,
            birthDate: birthDate
        });

        localStorage.setItem(email, data);
    }

    delete(email) {
        if (!localStorage.getItem(email)) {
            console.warn(`[AdminSystem] No account found for "${email}"`);
            return;
        }

        console.info(`[AdminSystem] Removing data from "${email}" account`);
        localStorage.removeItem(email);
    }
}