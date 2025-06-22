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
    
    createUserRow(user)

        
})

function createUserRow(user){
    const showUsersTable = document.getElementById('showUsers')
    const userRow = document.createElement('tr')
    userRow.classList = 'user'

    const deleteIcon = document.createElement('img')
        deleteIcon.id = 'deleteIcon'
        deleteIcon.src = 'icons/delete.png'
      
    const editIcon = document.createElement('img')
        editIcon.id = 'editIcon'
        editIcon.src = 'icons/edit.png'

    
    fillUserDiv(user, userRow)
    
    const td = document.createElement('td')


    const iconsDiv = document.createElement('div')

    iconsDiv.appendChild(deleteIcon)
    iconsDiv.appendChild(editIcon)
    td.appendChild(iconsDiv)
    userRow.appendChild(td)
    
    showUsersTable.appendChild(userRow)

}

function fillUserDiv(user, userDiv){
    for([key, value] of Object.entries(user)){
        if(value == '') value = key + '?'
        const attribute = document.createElement('td')
        attribute.innerHTML = value
        userDiv.appendChild(attribute)
        
    }
}


  