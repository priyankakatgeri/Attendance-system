let students = JSON.parse(localStorage.getItem("students")) || [];
let subjects = JSON.parse(localStorage.getItem("subjects")) || [];
let timetable = JSON.parse(localStorage.getItem("timetable")) || [];

let attendanceData = {};

/* ✅ Navigation */
function showSection(id) {
  document.querySelectorAll("section").forEach(sec => {
    sec.classList.remove("active");
  });
  document.getElementById(id).classList.add("active");
}

/* ✅ Add Student */
function addStudent() {
  let name = document.getElementById("studentName").value;
  let roll = document.getElementById("rollNo").value;

  if (!name || !roll) return alert("Enter Student Details!");

  students.push({ name, roll });
  localStorage.setItem("students", JSON.stringify(students));

  document.getElementById("studentName").value = "";
  document.getElementById("rollNo").value = "";

  loadStudents();
}

/* ✅ Load Students */
function loadStudents() {
  let list = document.getElementById("studentList");
  list.innerHTML = "";

  students.forEach(s => {
    list.innerHTML += `<li>${s.roll} - ${s.name}</li>`;
  });
}

/* ✅ Add Subject */
function addSubject() {
  let subject = document.getElementById("subjectName").value;

  if (!subject) return alert("Enter Subject Name!");

  subjects.push(subject);
  localStorage.setItem("subjects", JSON.stringify(subjects));

  document.getElementById("subjectName").value = "";

  loadSubjects();
}

/* ✅ DELETE Subject */
function deleteSubject(index) {
  let confirmDelete = confirm("Are you sure you want to delete this subject?");

  if (confirmDelete) {
    subjects.splice(index, 1);

    localStorage.setItem("subjects", JSON.stringify(subjects));

    loadSubjects();
    alert("✅ Subject Deleted Successfully!");
  }
}

/* ✅ Load Subjects */
function loadSubjects() {
  let list = document.getElementById("subjectList");
  let dropdown = document.getElementById("subjectSelect");
  let timeDropdown = document.getElementById("timetableSubject");

  list.innerHTML = "";
  dropdown.innerHTML = "";
  timeDropdown.innerHTML = "";

  subjects.forEach((sub, index) => {
    // ✅ Subject List with Delete Button
    list.innerHTML += `
      <li style="display:flex; justify-content:space-between; align-items:center;">
        ${sub}
        <button 
          onclick="deleteSubject(${index})"
          style="
            background:red;
            border:none;
            color:white;
            padding:5px 10px;
            border-radius:8px;
            cursor:pointer;">
          ❌ Delete
        </button>
      </li>
    `;

    // ✅ Dropdown Options
    dropdown.innerHTML += `<option>${sub}</option>`;
    timeDropdown.innerHTML += `<option>${sub}</option>`;
  });
}

/* ✅ Add Timetable */
function addTimetable() {
  let time = document.getElementById("timeSlot").value;
  let subject = document.getElementById("timetableSubject").value;

  if (!time) return alert("Enter Time Slot!");

  timetable.push(`${time} - ${subject}`);
  localStorage.setItem("timetable", JSON.stringify(timetable));

  document.getElementById("timeSlot").value = "";

  loadTimetable();
}

/* ✅ Load Timetable */
function loadTimetable() {
  let list = document.getElementById("timetableList");
  list.innerHTML = "";

  timetable.forEach(slot => {
    list.innerHTML += `<li>${slot}</li>`;
  });
}

/* ✅ Load Attendance */
function loadAttendance() {
  let table = document.getElementById("attendanceTable");
  table.innerHTML = "";

  attendanceData = {};

  students.forEach((s, i) => {
    attendanceData[s.roll] = "Present";

    table.innerHTML += `
      <tr>
        <td>${i + 1}</td>
        <td>${s.name}</td>
        <td>${s.roll}</td>
        <td>
          <span class="presentBtn"
            onclick="markStatus('${s.roll}','Present')">
            Present
          </span>

          <span class="absentBtn"
            onclick="markStatus('${s.roll}','Absent')">
            Absent
          </span>
        </td>
      </tr>
    `;
  });

  updateCounts();
}

/* ✅ Mark Status */
function markStatus(roll, status) {
  attendanceData[roll] = status;
  updateCounts();
}

/* ✅ Update Counts */
function updateCounts() {
  let present = Object.values(attendanceData).filter(x => x === "Present").length;
  let absent = Object.values(attendanceData).filter(x => x === "Absent").length;

  document.getElementById("presentCount").innerText = present;
  document.getElementById("absentCount").innerText = absent;
}

/* ✅ Save Attendance */
function saveAttendance() {
  localStorage.setItem("attendance", JSON.stringify(attendanceData));
  alert("✅ Attendance Saved Successfully!");
}

/* ✅ Auto Load Everything */
window.onload = function () {
  loadStudents();
  loadSubjects();
  loadTimetable();
};
