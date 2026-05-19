let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

/* SAVE */
function save(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

/* ADD TASK */
function addTask(){

    let task = {
        id: Date.now(),
        title: title.value,
        category: category.value,
        priority: priority.value,
        status: status.value,
        due: due.value,
        progress: 0
    };

    tasks.push(task);

    save();

    alert("Task Created 🚀");
}

/* RENDER */
function render(){

    let box = document.getElementById("taskList");

    if(!box) return;

    box.innerHTML = "";

    tasks.forEach(t=>{

        let overdue =
        new Date(t.due) < new Date()
        ? "Overdue"
        : "Active";

        box.innerHTML += `

        <div class="card p-3 mb-3">

        <h4>${t.title}</h4>

        <p>
        ${t.category} |
        ${t.priority} |
        ${t.status}
        </p>

        <p>Due: ${t.due}</p>

        <span class="badge bg-danger">
        ${overdue}
        </span>

        <div class="progress mt-2">

            <div
            class="progress-bar"
            style="width:${t.progress}%">
            </div>

        </div>

        <button
        class="btn btn-warning btn-sm mt-2"
        onclick="editTask(${t.id})">
        Edit
        </button>

        <button
        class="btn btn-danger btn-sm mt-2"
        onclick="deleteTask(${t.id})">
        Delete
        </button>

        </div>
        `;
    });

    updateDashboard();
}

/* DELETE */
function deleteTask(id){

    tasks = tasks.filter(t=>t.id !== id);

    save();

    render();
}

/* EDIT */
function editTask(id){

    let task = tasks.find(t=>t.id === id);

    let newTitle =
    prompt("Edit Title", task.title);

    if(newTitle){

        task.title = newTitle;

        save();

        render();
    }
}

/* SEARCH */
function searchTask(){

    let val =
    document
    .getElementById("search")
    .value
    .toLowerCase();

    let cards =
    document.querySelectorAll(".card");

    cards.forEach(card=>{

        card.style.display =
        card.innerText
        .toLowerCase()
        .includes(val)
        ? "block"
        : "none";
    });
}

/* DARK MODE */
function toggleMode(){

    document.body.classList.toggle("dark-mode");
}

/* DASHBOARD */
function updateDashboard(){

    if(document.getElementById("total")){

        total.innerText = tasks.length;

        done.innerText =
        tasks.filter(
        t=>t.status==="Completed"
        ).length;

        pending.innerText =
        tasks.filter(
        t=>t.status!=="Completed"
        ).length;
    }
}

/* CHART */
function loadChart(){

    let ctx =
    document.getElementById("chart");

    if(!ctx) return;

    new Chart(ctx, {

        type:"doughnut",

        data:{

            labels:[
                "Work",
                "Personal",
                "Urgent"
            ],

            datasets:[{

                data:[

                    tasks.filter(
                    t=>t.category==="Work"
                    ).length,

                    tasks.filter(
                    t=>t.category==="Personal"
                    ).length,

                    tasks.filter(
                    t=>t.category==="Urgent"
                    ).length
                ]
            }]
        }
    });
}

/* INIT */
render();
loadChart();
updateDashboard();