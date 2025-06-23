import { loadData, saveData, removeData } from "./dataManager.js"


init()

const submitBtn = document.getElementById('add')

class User{
   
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


addEventListener('click', e =>{
  
   if(e.target.id == 'deleteIcon'){
    const tr = e.target.closest('tr.user')
    deleteUser(tr.id)
   }

   if(e.target.id == 'editIcon'){

   }
})




submitBtn.addEventListener("click", e=>{
   
    const user = new User(  document.getElementById('name').value,
                            document.getElementById('dateOfBirth').value,
                            document.getElementById('phone').value,
                            document.getElementById('email').value,
                            document.getElementById('nationality').value,
                            document.getElementById('occupation').value)
    
  
    saveUser(user)
    createUserRow(user)
    
    

        
})

function createUserRow(user){
    const showUsersTable = document.getElementById('showUsers')
    const userRow = document.createElement('tr')
    userRow.classList = 'user'

    

    const deleteIcon = document.createElement('img')
        deleteIcon.id = 'deleteIcon'
        deleteIcon.src = '../icons/delete.png'
      
    const editIcon = document.createElement('img')
        editIcon.id = 'editIcon'
        editIcon.src = '../icons/edit.png'

    
    fillUserRow(user, userRow)
    
    const td = document.createElement('td')


    const iconsDiv = document.createElement('div')

    iconsDiv.appendChild(deleteIcon)
    iconsDiv.appendChild(editIcon)
    td.appendChild(iconsDiv)
    userRow.appendChild(td)
    
    showUsersTable.appendChild(userRow)
   

}

function fillUserRow(user, userDiv){
    for(let [key, value] of Object.entries(user)){
        if(key == 'id'){
           userDiv.id = value
           continue
        }
        if(value == '') value = key + '?'   
        const attribute = document.createElement('td')
        attribute.innerHTML = value
        userDiv.appendChild(attribute)
        
    }



}


function init(){
    const usersArray = loadUsers()
    for(let user of usersArray){
        createUserRow(user)
    }
}


function loadUsers(){
   return loadData('users')
}


function saveUser(user){
    const usersArray = loadData('users')
    usersArray.push(user)
    saveData('users', usersArray)
   
}

function deleteUser(id){
    const usersArray = loadUsers()
    const newUsersArray = usersArray.filter(user => user.id !== id)
    document.getElementById(id).remove()
    saveData('users', newUsersArray)

    
}


  