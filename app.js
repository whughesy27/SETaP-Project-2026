const defaultData = [
    {
        id: 1,
        name: "Dr. Alan Turing",
        interests: ["Cryptography", "Machine Learning"],
        projects: ["Enigma Simulator", "AI Chatbot"]
    },
    {
        id: 2,
        name: "Dr. Grace Hopper",
        interests: ["Compilers", "Software Testing"],
        projects: ["Automated Bug Tracker System"]
    }
];

let staffDb = JSON.parse(localStorage.getItem('staffDb'));
if (!staffDb || staffDb.length === 0) {
    staffDb = defaultData;
    localStorage.setItem('staffDb', JSON.stringify(staffDb));
}

let currentStaffId = staffDb.length > 0 ? staffDb[0].id : null;

function renderStudentView() {
    const list = document.getElementById('staff-list');
    if (!list) return; 
    
    list.innerHTML = ''; 
    
    if (staffDb.length === 0) {
        list.innerHTML = "<p>No supervisors available.</p>";
        return;
    }

    staffDb.forEach(staff => {
        // Updated to use the CSS 'card' class instead of inline styles
        let html = `
            <div class="card">
                <h3 style="margin-top: 0;">${staff.name}</h3>
                <strong>Areas of Interest:</strong>
                <ul>${staff.interests.map(i => `<li>${i}</li>`).join('') || "<li>None listed</li>"}</ul>
                <strong>Project Ideas:</strong>
                <ul>${staff.projects.map(p => `<li>${p}</li>`).join('') || "<li>None listed</li>"}</ul>
            </div>
        `;
        list.innerHTML += html;
    });
}

function renderStaffDashboard() {
    const interestsList = document.getElementById('interests-list');
    const projectsList = document.getElementById('projects-list');
    const staffSelector = document.getElementById('staff-selector');
    
    if (!interestsList || !projectsList || !staffSelector) return; 

    staffSelector.innerHTML = '';
    staffDb.forEach(s => {
        const isSelected = s.id === currentStaffId ? 'selected' : '';
        staffSelector.innerHTML += `<option value="${s.id}" ${isSelected}>${s.name}</option>`;
    });

    if (staffDb.length === 0) {
        document.getElementById('welcome-msg').innerText = "No staff members exist. Please add one.";
        interestsList.innerHTML = '';
        projectsList.innerHTML = '';
        return;
    }

    const myProfile = staffDb.find(s => s.id === currentStaffId);
    if (!myProfile) return;

    document.getElementById('welcome-msg').innerText = `Editing Profile: ${myProfile.name}`;

    interestsList.innerHTML = '';
    myProfile.interests.forEach((interest, index) => {
        interestsList.innerHTML += `
            <li style="margin-bottom: 10px;">
                ${interest} 
                <button onclick="editItem('interest', ${index})" style="margin-left: 10px;">Edit</button>
                <button onclick="deleteItem('interest', ${index})" style="background-color: #d9534f;">Delete</button>
            </li>`;
    });

    projectsList.innerHTML = '';
    myProfile.projects.forEach((project, index) => {
        projectsList.innerHTML += `
            <li style="margin-bottom: 10px;">
                ${project} 
                <button onclick="editItem('project', ${index})" style="margin-left: 10px;">Edit</button>
                <button onclick="deleteItem('project', ${index})" style="background-color: #d9534f;">Delete</button>
            </li>`;
    });
}

function changeStaff(selectElement) {
    currentStaffId = parseInt(selectElement.value);
    renderStaffDashboard();
}

function addNewStaff() {
    const input = document.getElementById('new-staff-name');
    if (input.value.trim() !== '') {
        const newStaff = {
            id: Date.now(), 
            name: input.value.trim(),
            interests: [],
            projects: []
        };
        staffDb.push(newStaff);
        localStorage.setItem('staffDb', JSON.stringify(staffDb));
        input.value = '';
        currentStaffId = newStaff.id; 
        renderStaffDashboard();
    }
}

function deleteCurrentStaff() {
    if (staffDb.length === 0) return;
    if (confirm("Are you sure you want to completely delete this staff member?")) {
        staffDb = staffDb.filter(s => s.id !== currentStaffId);
        localStorage.setItem('staffDb', JSON.stringify(staffDb));
        currentStaffId = staffDb.length > 0 ? staffDb[0].id : null; 
        renderStaffDashboard();
    }
}

function addItem(type) {
    if (!currentStaffId) return alert("Please add a staff member first.");
    const inputId = type === 'interest' ? 'new-interest' : 'new-project';
    const input = document.getElementById(inputId);
    const val = input.value.trim();
    
    if (val) {
        const myProfile = staffDb.find(s => s.id === currentStaffId);
        if (type === 'interest') myProfile.interests.push(val);
        else myProfile.projects.push(val);
        
        localStorage.setItem('staffDb', JSON.stringify(staffDb));
        input.value = ''; 
        renderStaffDashboard(); 
    }
}

function deleteItem(type, index) {
    const myProfile = staffDb.find(s => s.id === currentStaffId);
    if (type === 'interest') myProfile.interests.splice(index, 1);
    else myProfile.projects.splice(index, 1);
    
    localStorage.setItem('staffDb', JSON.stringify(staffDb));
    renderStaffDashboard();
}

function editItem(type, index) {
    const myProfile = staffDb.find(s => s.id === currentStaffId);
    const currentText = type === 'interest' ? myProfile.interests[index] : myProfile.projects[index];
    
    const newText = prompt("Edit your entry:", currentText);
    
    if (newText !== null && newText.trim() !== '') {
        if (type === 'interest') myProfile.interests[index] = newText.trim();
        else myProfile.projects[index] = newText.trim();
        
        localStorage.setItem('staffDb', JSON.stringify(staffDb));
        renderStaffDashboard();
    }
}

window.onload = () => {
    renderStudentView();
    renderStaffDashboard();
};