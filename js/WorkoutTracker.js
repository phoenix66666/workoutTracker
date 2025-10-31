export default class WorkoutTracker {
    constructor(root){
          this.root=root;
          this.root.insertAdjacentHTML("afterbegin", WorkoutTracker.html())
           this.entries=[]
           this.loadEntries()
           this.updateView()
           this.root.querySelector(".tracker__add").addEventListener("click",()=>{
            const date=new Date()
            const year = date.getFullYear();
            const month=(date.getMonth()+1).toString().padStart(2,"0");
            const day=date.getDay().toString().padStart(2,"0");

            this.addEntry({
                date:"",
                workout:"",
                duration:"",
                notes:""
            })
          })
    }

    static html(){
        return `
          <table class="tracker">
            <thead>
                <tr>
                    <th>Date</th>
                    <th>Workout</th>
                    <th>Duration</th>
                    <th>Notes</th>
                    <th>Delete</th>
                </tr>
            </thead>
            <tbody class="tracker__entries"></tbody>
            <tbody>
                <tr class="tracker__row tracker__row--add">
                    <td colspan="5">
                        <span class="tracker__add">
                            Add New Workout
                        </span>
                    </td>
                </tr>
            </tbody>
        </table>
        `
    }

        static rowHtml(){
        return `
          <tr class="tracker__row">
                    <td>
                        <input type="date" class="tracker__date">
                    </td>
                    <td>
                        <select  class="tracker__workout">
                            <option value="walking">Walking</option>
                            <option value="running">Running</option>
                            <option value="cycling">Cycling</option>
                            <option value="weight-training">Weight Training</option>
                            <option value="swimming">Swimming</option>
                            <option value="yoga">Yoga</option>
                        </select>
                    </td>
                    <td>
                        <input type="number" class="tracker__duration">
                        <span class="tracker__text">minutes</span>
                    </td>
                       <td>
                         <input type="text"  class="tracker__notes" value=""> 
                    </td>
                    <td>
                        <button type="button" class="tracker__button tracker__delete">Delete

                        </button>
                    </td>
                </tr>
        `
    }





    loadEntries()
    {
        this.entries= JSON.parse(localStorage.getItem("workout-tracker-entries")||"[]")
        
    }

    saveEntries()
    {
        localStorage.setItem("workout-tracker-entries", JSON.stringify(this.entries))
    }
    updateView()
    {
        const tableBody=this.root.querySelector(".tracker__entries");
        const addRow = data=>{
           
            const template = document.createElement("template")
            let row=null

            template.innerHTML=WorkoutTracker.rowHtml().trim()
            row=template.content.firstElementChild;
            row.querySelector(".tracker__date").value=data.date;
            row.querySelector(".tracker__workout").value=data.workout;
            row.querySelector(".tracker__duration").value=data.duration;
            row.querySelector(".tracker__notes").value=data.notes;
            row.querySelector(".tracker__date").addEventListener("change",({target})=>{
                data.date = target.value;
                this.saveEntries();
            })
            row.querySelector(".tracker__workout").addEventListener("change",({target})=>{

                if(target.value=="weight-training")
                {
                    let bodypart
                    bodypart=prompt("which bodypart of your weight-training?")

                   row.querySelector(".tracker__notes").value=bodypart
                   data.notes=bodypart;
                   
                   
                }
                 
                 data.workout = target.value;
                 
                 this.saveEntries();
                 
            })
            row.querySelector(".tracker__duration").addEventListener("change",({target})=>{
                data.duration = target.value;
                this.saveEntries();
            })

             row.querySelector(".tracker__notes").addEventListener("change",({target})=>{
                data.notes = target.value;
                this.saveEntries();
            })
           
            row.querySelector(".tracker__delete").addEventListener("click",()=>{
                this.deleteEntry(data);
                this.saveEntries();
            })

            tableBody.appendChild(row)
        };
        tableBody.querySelectorAll(".tracker__row").forEach(row=>{
            row.remove()
        })

        this.entries.forEach(data=>addRow(data))

     }

    addEntry(data)
    {
        this.entries.push(data);
        this.saveEntries();
        this.updateView();
    }

    deleteEntry(dataToDelete){
     this.entries=this.entries.filter(data=>data!=dataToDelete)
     this.saveEntries();
     this.updateView();
    }
}