import { loadData, saveData } from "../js/dataManager.js"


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


addEventListener('click',  e =>{
    const tr = e.target.closest('tr.user')
    if(e.target.id == 'deleteIcon'){ 
    deleteUser(tr.id)
    }

    if(e.target.id == 'editIcon'){
         editUser(tr)
       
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

     const confirmIcon = document.createElement('img')
        confirmIcon.classList = 'confirmIcon'
        confirmIcon.src = '../../src/icons/confirm.png'
        confirmIcon.style.display = 'none'

    const deleteIcon = document.createElement('img')
        deleteIcon.id = 'deleteIcon'
        deleteIcon.src = '../../src/icons/delete.png'
        
      
    const editIcon = document.createElement('img')
        editIcon.id = 'editIcon'
        editIcon.src = '../../src/icons/edit.png' 

    
    fillUserRow(user, userRow)
    
    const td = document.createElement('td')
    td.classList = 'iconsDiv'


    const iconsDiv = document.createElement('div')

    iconsDiv.appendChild(deleteIcon)
    iconsDiv.appendChild(editIcon)
    iconsDiv.appendChild(confirmIcon)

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

function editUser(UserTr){
    
   for(let info of UserTr.children){
        if(info.classList == "iconsDiv"){
            const iconsDiv = info.children[0]
            for(let icon of iconsDiv.children){
                if( window.getComputedStyle(icon).display == "none"){
                    icon.style.display = "inline"
                }else{
                    (window.getComputedStyle(icon).display != "none") 
                    icon.style.display = "none"
                }
            }
            continue
        }

        const input = document.createElement('input')
        input.style.width = '90%'
        input.style.fontSize = '15px'
        input.style.textAlign = 'center'


        input.type = 'text'
        input.value = info.innerHTML
        const temp = info.innerHTML
        info.innerHTML = info.innerHTML.replace(temp, '')
        info.appendChild(input)

        
   }


   const confirmBtn = UserTr.querySelector('.confirmIcon')
   confirmBtn.addEventListener('click', () =>{
        updateUser(UserTr)
        for(const td of UserTr.children){
            const inp = td.querySelector('input')
            if(inp) td.textContent = inp.value
        }

        const iconsDiv = UserTr.querySelector(".iconsDiv > div")
        for(let icon of iconsDiv.children){
            if( window.getComputedStyle(icon).display == "none"){
                icon.style.display = "inline"
            }else{
                icon.style.display = "none"
            }
        }

        console.log('atravessie')
   }, {once: true})  
}


function updateUser(userTr){
    const updatedUser =  convertTrIntoUser(userTr)
    const usersArray = loadUsers()
    const newUsersArray = usersArray.map((user, index, array) =>{
        if(user.id == updatedUser.id){
            return updatedUser
        }
        return user
    })
   
    saveData('users', newUsersArray)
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

function convertTrIntoUser(userTr){
   
    const UserArray = []
    for(let input of userTr.children){
        let info =(input.firstChild.value)
        console.log(info)
        UserArray.push(info)
    }

    const user = new User(UserArray[0], UserArray[1], UserArray[2], UserArray[3], UserArray[4], UserArray[5])
    user.id = userTr.id
    console.log("novo usuario: ", user)
    return user

}



  