let create = document.getElementById("create")
let add = document.getElementById("add")
let menu = document.getElementById('Menu')
let sideBar = document.getElementById('side-bar')
let form = document.getElementById("form")
let cancel = document.getElementById("cancel")
let list = document.getElementById("list")
let completed = document.getElementById("finished-tasks")
let taskname = document.getElementById("task")
let priority = document.getElementById("choice")
let editingTask = null
let inputData = null
let allTasks = []
let edit = ''
let temp1 = ''
let temp2 = ''

//For form to create tasks appear
add.onclick = function () {
    form.classList.remove('disappear')
}

//For menu to appear
menu.onclick = function() {
    sideBar.classList.toggle('invisible')
    sideBar.classList.toggle('visible')
}

//when we click on this button task gets created
create.onclick = function () {
    if (editingTask !== null) {
        if (temp1 === taskname.value && temp2 === priority.value) {
            alert("Task already exists")
        } else {
            //Adding the edited task
            let ID = editingTask.dataset.id
            allTasks = JSON.parse(localStorage.getItem('tasks'))
            allTasks = allTasks.filter(e => e.id != ID)
            inputData = {
                'name': taskname.value,
                'tag': choice(),
                'status':'pending',
                'id': Date.now()
            }
            allTasks.push(inputData)
            localStorage.setItem('tasks',JSON.stringify(allTasks))
            task(inputData.name,inputData.tag,inputData.status,inputData.id)
            editingTask.remove() //Deleting the original task
            temp1 = ''
            temp2 = ''
        }
    } else { 
        //Adding new task logic
        allTasks = JSON.parse(localStorage.getItem('tasks')) || []
        inputData = {
                'name': taskname.value,
                'tag': choice(),
                'status':'pending',
                'id': Date.now()
            }
            allTasks.push(inputData)
            localStorage.setItem('tasks',JSON.stringify(allTasks))
            task(inputData.name,inputData.tag,inputData.status,inputData.id)
    }
    form.classList.add('disappear')
}

//Getting values from localStorage after reload
allTasks = JSON.parse(localStorage.getItem('tasks'))

allTasks.forEach(e => {
    let tname = e.name
    let pri = e.tag
    let stats = e.status
    let id = e.id
    task(tname,pri,stats,e.id)
});

//to cancel the task that's been entered
cancel.onclick = function () {
    taskname.value = ""
    priority.value = ""
    confirm("task cancelled, please try again")
    form.classList.add('disappear')
}

//Task creation
function task(tname, pri,stats,ID) {
    let separator = document.createElement("div")
    let left = document.createElement("div")
    let right = document.createElement("div")
    let checkboxHolder = document.createElement("span")
    let content = document.createElement("span")
    let del = document.createElement('button')
    let edit = document.createElement('button')
    checkboxHolder.classList.add("cb")
    checkboxHolder.innerHTML = " "
    del.innerHTML = `<img style="height:20px; width:20px" src="assets/delete-1-svgrepo-com.svg" alt="">`
    edit.innerHTML = `<img style="height:20px; width:20px" src="assets/edit-svgrepo-com.svg" alt="">`
    content.innerHTML = tname
    content.classList.add("name")
    left.classList.add("left")
    right.classList.add("right")
    del.classList.add('design')
    edit.classList.add('design')
    separator.classList.add(pri)
    separator.classList.add(stats)
    separator.classList.add("containers")
    separator.dataset.id = ID
    left.append(checkboxHolder)
    left.append(content)
    separator.append(left)
    right.append(edit)
    right.append(del)
    separator.append(right)
    if (stats === 'pending') {
        if (separator.classList.contains("I&U")) {
            document.getElementById('1').append(separator)
        } else if (separator.classList.contains("I&NU")) {
            document.getElementById('2').append(separator)
        } else if (separator.classList.contains("NI&U")) {
            document.getElementById('3').append(separator)
        } else if (separator.classList.contains("NI&NU")) {
            document.getElementById('4').append(separator)
        }
    } else {
        completed.append(separator)
        content.classList.toggle("strikeoff")
        checkboxHolder.classList.toggle('clicked')
    }
    //Reset of fields after task creation
    taskname.value = ""
    priority.value = ""

    //delete function 
    del.onclick = function (e) {
        alert("are you sure you want to delete this task?")
        let id = e.target.parentNode.parentNode.dataset.id
        console.log(id)
        allTasks = JSON.parse(localStorage.getItem('tasks'))
        allTasks = allTasks.filter(e => e.id !== ID)
        localStorage.setItem('tasks',JSON.stringify(allTasks))
        e.target.parentNode.parentNode.remove()
        confirm("task deleted")
    }

    //edit function
    edit.onclick = function (e) {
        form.classList.remove('disappear') //for form to appear
        editingTask = e.target.parentNode.parentNode
        taskname.value = e.target.parentNode.parentNode.querySelector('.name').innerHTML
        if (e.target.parentNode.parentNode.classList.contains('I&U')) {
            priority.value = 1
        }else if (e.target.parentNode.parentNode.classList.contains('I&NU')) {
            priority.value = 2
        }else if (e.target.parentNode.parentNode.classList.contains('NI&U')) {
            priority.value = 3
        }else if (e.target.parentNode.parentNode.classList.contains('NI&NU')) {
            priority.value = 4
        }

        temp1 = e.target.parentNode.parentNode.querySelector('.name').innerHTML
        temp2 = priority.value
        console.log(temp1)
        console.log(temp2)
    }

}

//Priority logic
function choice() {
    let tag = document.getElementById("choice").value
    if (tag === '') {
        alert("Kindly select a tag")
        return
    }
    else {
        if (tag === '1') {
            return "I&U"
        } else if (tag === '2') {
            return "I&NU"
        } else if (tag === '3') {
            return "NI&U"
        } else if (tag === '4') {
            return "NI&NU"
        }
    }
}

list.onclick = function (e) {
    if (e.target.tagName === "SPAN") {
        //logic for tasks to mark as complete
        let currentElement = e.target.nextSibling
        let targetid = e.target.parentNode.parentNode.dataset.id
        currentElement.classList.toggle("strikeoff") //toggles strikeoff class here
        e.target.classList.toggle('clicked') //toggles clicked class here to style checkbox
        if (currentElement.classList.contains("strikeoff")) { //checks for the strikeoff class and adds the whole task according to scenario
            completed.append(currentElement.parentNode.parentNode)
            allTasks = JSON.parse(localStorage.getItem('tasks'))
            allTasks.forEach(e => {
                if (e.id == targetid) {
                    e.status = "Done"
                }
            })
            localStorage.setItem('tasks',JSON.stringify(allTasks))
        } else {
            allTasks = JSON.parse(localStorage.getItem('tasks'))
            allTasks.forEach(e => {
                if (e.id == targetid) {
                    e.status = "pending"
                }
            })
            //logic to mark as incomplete or pending
            localStorage.setItem('tasks',JSON.stringify(allTasks))
            if (currentElement.parentNode.parentNode.classList.contains("I&U")) {
                document.getElementById('1').append(e.target.parentNode.parentNode)
            } else if (currentElement.parentNode.parentNode.classList.contains("I&NU")) {
                document.getElementById('2').append(e.target.parentNode.parentNode)
            } else if (currentElement.parentNode.parentNode.classList.contains("NI&U")) {
                document.getElementById('3').append(e.target.parentNode.parentNode)
            } else if (currentElement.parentNode.parentNode.classList.contains("NI&NU")) {
                document.getElementById('4').append(e.target.parentNode.parentNode)
            }
        }
    }
}