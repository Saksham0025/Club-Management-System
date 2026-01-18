let members = JSON.parse(localStorage.getItem("members")) || [];
const memberTable = document.getElementById("memberTable");
document.getElementById("memberForm").addEventListener("submit", addMember);
function addMember(e){
    e.preventDefault();
    let m = {
        name: document.getElementById("name").value,
        reg: document.getElementById("reg").value,
        role: document.getElementById("role").value,
        contact: document.getElementById("contact").value
    };

    members.push(m);
    localStorage.setItem("members", JSON.stringify(members));
    displayMembers();
    e.target.reset();
    loadAttendance();
}
function displayMembers(){
    memberTable.innerHTML="";
    members.forEach((m,i)=>{
    memberTable.innerHTML+=`
    <tr>
        <td>${m.name}</td>
        <td>${m.reg}</td>
        <td>${m.role}</td>
        <td>${m.contact}</td>
        <td><button class="del" onclick="delMember(${i})">Delete</button></td>
    </tr>`;
    });
}
function delMember(i){
    members.splice(i,1);
    localStorage.setItem("members",JSON.stringify(members));
    displayMembers();
    loadAttendance();
}

let events = JSON.parse(localStorage.getItem("events")) || [];
const eventTable=document.getElementById("eventTable");
document.getElementById("eventForm").addEventListener("submit",addEvent);
function addEvent(e){
    e.preventDefault();
    let ev={
        name:eventName.value,
        date:eventDate.value,
        time:eventTime.value,
        desc:eventDesc.value
    };
    events.push(ev);
    localStorage.setItem("events",JSON.stringify(events));
    displayEvents();
    e.target.reset();
    loadEventDropdown();
}
function displayEvents(){
    eventTable.innerHTML="";
    events.forEach(e=>{
    eventTable.innerHTML+=`
    <tr>
    <td>${e.name}</td>
    <td>${e.date}</td>
    <td>${e.time}</td>
    <td>${e.desc}</td>
    </tr>`;
    });
}

let attendance = JSON.parse(localStorage.getItem("attendance")) || {};
function loadEventDropdown(){
    let sel=document.getElementById("eventSelect");
    sel.innerHTML="";
    events.forEach((e,i)=>{
    sel.innerHTML+=`<option value="${i}">${e.name}</option>`;
    });
    loadAttendance();
}
function loadAttendance(){
    let table=document.getElementById("attendanceTable");
    let ev=document.getElementById("eventSelect").value;
    table.innerHTML="";
    members.forEach((m,i)=>{
    table.innerHTML+=`
    <tr>
    <td>${m.name}</td>
    <td>
    <select id="att-${i}">
    <option>Present</option>
    <option>Absent</option>
    </select>
    </td>
    </tr>`;
    });
}
function saveAttendance(){
    let ev=document.getElementById("eventSelect").value;
    attendance[ev]=[];
    members.forEach((m,i)=>{
    let status=document.getElementById(`att-${i}`).value;
    attendance[ev].push(status);
    });
    localStorage.setItem("attendance",JSON.stringify(attendance));
    showSummary();
}

function showSummary(){
    let ev=document.getElementById("eventSelect").value;
    let data=attendance[ev]||[];
    let p=data.filter(x=>x=="Present").length;
    let a=data.filter(x=>x=="Absent").length;

    document.getElementById("summary").innerHTML=
    `<h3>Summary</h3>
    <p>Present: ${p}</p>
    <p>Absent: ${a}</p>`;
}

displayMembers();
displayEvents();
loadEventDropdown();
