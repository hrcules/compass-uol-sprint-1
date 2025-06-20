const submitBtn = document.getElementById('add')

class User{
    constructor(name, dateOfBirth, phone, email, nationality, occupation){
        this.index,
        this.name = name
        this.dateOfBirth = dateOfBirth
        this.phone = phone
        this.email = email
        this.nationality = nationality
        this.occupation = occupation
    }

    getIdex(){

    }


}




submitBtn.addEventListener("click", e=>{
   
    const user = new User(  document.getElementById('name').value,
                            document.getElementById('dateOfBirth').value,
                            document.getElementById('phone').value,
                            document.getElementById('email').value,
                            document.getElementById('nationality').value,
                            document.getElementById('occupation').value)
    
    createUserDiv(user)

        
})

function createUserDiv(user){
    const showUsersDiv = document.getElementById('showUsers')
    const userDiv = document.createElement('div')
    userDiv.classList = 'user'

    const deleteIcon = document.createElement('img')
        deleteIcon.id = 'deleteIcon'
        deleteIcon.src = 'icons/delete.png'
      
    const editIcon = document.createElement('img')
        editIcon.id = 'editIcon'
        editIcon.src = 'icons/edit.png'

    
    fillUserDiv(user, userDiv)
    
    const iconsDiv = document.createElement('div')
    iconsDiv.appendChild(deleteIcon)
    iconsDiv.appendChild(editIcon)
    userDiv.append(iconsDiv)
    
    showUsersDiv.appendChild(userDiv)

}

function fillUserDiv(user, userDiv){
    for([key, value] of Object.entries(user)){
        if(value == '') value = key + '?'
        const attribute = document.createElement('p')
        attribute.innerHTML = value
        userDiv.appendChild(attribute)
        
    }
}


  