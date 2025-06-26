export class User{
   
    constructor(name, dateOfBirth, phone, email, nationality, occupation){
        this.id = this.generateId()
        this.name = name
        this.dateOfBirth = dateOfBirth
        this.phone = phone
        this.email = email
        this.nationality = nationality
        this.occupation = occupation
    }

    generateId(){
        return Date.now().toString()
    }

}


