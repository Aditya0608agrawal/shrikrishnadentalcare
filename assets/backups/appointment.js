/* ==========================================
   SHRI KRISHNA DENTAL CARE
   APPOINTMENT PAGE
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    initializeDate();

    initializeTimeSlots();

    initializeForm();

    initializeBackToTop();

});

/* ==========================================
SET MINIMUM DATE
========================================== */

function initializeDate() {

    const dateInput = document.getElementById("appointmentDate");

    if (!dateInput) return;

    const today = new Date();

    today.setMinutes(today.getMinutes() - today.getTimezoneOffset());

    dateInput.min = today.toISOString().split("T")[0];

}

/* ==========================================
TIME SLOT SELECTION
========================================== */

let selectedTime = "";

function initializeTimeSlots() {

    const slots = document.querySelectorAll(".time-slot");

    slots.forEach(slot => {

        slot.addEventListener("click", () => {

            slots.forEach(btn => btn.classList.remove("active"));

            slot.classList.add("active");

            selectedTime = slot.innerText;

        });

    });

}

/* ==========================================
FORM
========================================== */

function initializeForm() {

    const form = document.getElementById("appointmentForm");

    if (!form) return;

    form.addEventListener("submit", submitAppointment);

}

/* ==========================================
SUBMIT
========================================== */

function submitAppointment(e) {

    e.preventDefault();

    const patientName =
        document.getElementById("patientName").value.trim();

    const phone =
        document.getElementById("patientPhone").value.trim();

    const email =
        document.getElementById("patientEmail").value.trim();

    const doctor =
        document.getElementById("doctor").value;

    const date =
        document.getElementById("appointmentDate").value;

    const treatment =
        document.getElementById("treatment").value;

    const notes =
        document.getElementById("notes").value;

    if (
        patientName === "" ||
        phone === "" ||
        doctor === "" ||
        date === "" ||
        treatment === ""
    ) {

        alert("Please fill all required fields.");

        return;

    }

    if (selectedTime === "") {

        alert("Please select a time slot.");

        return;

    }

    const appointmentID = generateAppointmentID();

    const appointment = {

        appointmentID,

        patientName,

        phone,

        email,

        doctor,

        date,

        time: selectedTime,

        treatment,

        notes,

        status: "Confirmed",

        createdAt: new Date().toLocaleString()

    };

    saveAppointment(appointment);

}

/* ==========================================
GENERATE APPOINTMENT ID
========================================== */

function generateAppointmentID() {

    const today = new Date();

    const year = today.getFullYear();

    const month = String(today.getMonth() + 1).padStart(2, "0");

    const day = String(today.getDate()).padStart(2, "0");

    let counter = Number(localStorage.getItem("appointmentCounter")) || 0;

    counter++;

    localStorage.setItem("appointmentCounter", counter);

    const serial = String(counter).padStart(3, "0");

    return `SKDC-${year}${month}${day}-${serial}`;

}

/* ==========================================
SAVE APPOINTMENT
========================================== */

function saveAppointment(appointment) {

    let appointments =
        JSON.parse(localStorage.getItem("appointments")) || [];

    appointments.push(appointment);

    localStorage.setItem(

        "appointments",

        JSON.stringify(appointments)

    );

      clearDraft();
    sendWhatsAppConfirmation(appointment);

    showToast("Appointment booked successfully!");

    showSuccessModal(appointment);

    

}

/* ==========================================
SUCCESS MODAL
========================================== */

function showSuccessModal(appointment) {

    const id =
        document.getElementById("appointmentID");

    if (id) {

        id.innerHTML =
            "Appointment ID : <strong>" +
            appointment.appointmentID +
            "</strong>";

    }

    if (typeof bootstrap !== "undefined") {

        const modal = new bootstrap.Modal(

            document.getElementById("successModal")

        );

        modal.show();

    } else {

        alert(
            "Appointment Booked!\n\nID : " +
            appointment.appointmentID
        );

    }

    resetAppointmentForm();

}

/* ==========================================
RESET FORM
========================================== */

function resetAppointmentForm() {

    const form =
        document.getElementById("appointmentForm");

    if (form) {

        form.reset();

    }

    selectedTime = "";

    document.querySelectorAll(".time-slot")

    .forEach(slot => {

        slot.classList.remove("active");

    });

}

/* ==========================================
GET ALL APPOINTMENTS
========================================== */

function getAppointments() {

    return JSON.parse(

        localStorage.getItem("appointments")

    ) || [];

}

/* ==========================================
CONSOLE TEST
========================================== */

console.log(

    "Total Appointments :",

    getAppointments().length

);

/* ==========================================
VALIDATION FUNCTIONS
========================================== */

function validateName(name) {

    const regex = /^[A-Za-z ]{3,50}$/;

    return regex.test(name);

}

function validatePhone(phone) {

    const regex = /^[6-9]\d{9}$/;

    return regex.test(phone);

}

function validateEmail(email) {

    if (email.trim() === "") return true;

    const regex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return regex.test(email);

}

function validateDate(date) {

    const selected = new Date(date);

    const today = new Date();

    today.setHours(0,0,0,0);

    return selected >= today;

}

/* ==========================================
SHOW ERROR
========================================== */

function showError(message) {

    alert(message);

}

/* ==========================================
REPLACE submitAppointment()
WITH THIS VERSION
========================================== */

function submitAppointment(e){

    e.preventDefault();

    const patientName =
        document.getElementById("patientName").value.trim();

    const phone =
        document.getElementById("patientPhone").value.trim();

    const email =
        document.getElementById("patientEmail").value.trim();

    const doctor =
        document.getElementById("doctor").value;

    const date =
        document.getElementById("appointmentDate").value;

    const treatment =
        document.getElementById("treatment").value;

    const notes =
        document.getElementById("notes").value.trim();

    /* Required */

    if(
        patientName==="" ||
        phone==="" ||
        doctor==="" ||
        date==="" ||
        treatment===""
    ){

        showError("Please fill all required fields.");

        return;

    }

    /* Name */

    if(!validateName(patientName)){

        showError("Please enter a valid patient name.");

        return;

    }

    /* Phone */

    if(!validatePhone(phone)){

        showError("Please enter a valid 10-digit mobile number.");

        return;

    }

    /* Email */

    if(!validateEmail(email)){

        showError("Please enter a valid email address.");

        return;

    }

    /* Date */

    if(!validateDate(date)){

        showError("Past dates are not allowed.");

        return;

    }

    /* Time */

    if(selectedTime===""){

        showError("Please select a time slot.");

        return;

    }

    const appointmentID =
        generateAppointmentID();

    const appointment={

        appointmentID,

        patientName,

        phone,

        email,

        doctor,

        date,

        time:selectedTime,

        treatment,

        notes,

        status:"Confirmed",

        createdAt:new Date().toLocaleString()

    };

    saveAppointment(appointment);

}

/* ==========================================
LIVE PHONE INPUT
========================================== */

const phoneInput =
document.getElementById("patientPhone");

if(phoneInput){

phoneInput.addEventListener("input",()=>{

phoneInput.value=
phoneInput.value.replace(/\D/g,"");

if(phoneInput.value.length>10){

phoneInput.value=
phoneInput.value.slice(0,10);

}

});

}

/* ==========================================
LIVE NAME INPUT
========================================== */

const nameInput =
document.getElementById("patientName");

if(nameInput){

nameInput.addEventListener("input",()=>{

nameInput.value=
nameInput.value.replace(/[^A-Za-z ]/g,"");

});

}

/* ==========================================
PRINT APPOINTMENT RECEIPT
========================================== */

function printAppointmentReceipt(appointment){

const receipt=`

<html>

<head>

<title>Appointment Receipt</title>

<style>

body{

font-family:Arial,sans-serif;

padding:40px;

line-height:1.8;

}

h2{

color:#2E86DE;

}

table{

width:100%;

border-collapse:collapse;

margin-top:20px;

}

td{

border:1px solid #ddd;

padding:10px;

}

</style>

</head>

<body>

<h2>Shri Krishna Dental Care</h2>

<h3>Appointment Receipt</h3>

<table>

<tr>

<td>Appointment ID</td>

<td>${appointment.appointmentID}</td>

</tr>

<tr>

<td>Patient</td>

<td>${appointment.patientName}</td>

</tr>

<tr>

<td>Doctor</td>

<td>${appointment.doctor}</td>

</tr>

<tr>

<td>Treatment</td>

<td>${appointment.treatment}</td>

</tr>

<tr>

<td>Date</td>

<td>${appointment.date}</td>

</tr>

<tr>

<td>Time</td>

<td>${appointment.time}</td>

</tr>

<tr>

<td>Phone</td>

<td>${appointment.phone}</td>

</tr>

<tr>

<td>Status</td>

<td>${appointment.status}</td>

</tr>

</table>

<br>

<p>

Thank you for choosing Shri Krishna Dental Care.

</p>

</body>

</html>

`;

const printWindow=window.open("","","width=900,height=700");

printWindow.document.write(receipt);

printWindow.document.close();

printWindow.print();

}

/* ==========================================
SEARCH APPOINTMENT
========================================== */

function searchAppointment(id){

const appointments=getAppointments();

return appointments.find(

item=>item.appointmentID===id

);

}

/* ==========================================
CANCEL APPOINTMENT
========================================== */

function cancelAppointment(id){

let appointments=getAppointments();

appointments=appointments.map(item=>{

if(item.appointmentID===id){

item.status="Cancelled";

}

return item;

});

localStorage.setItem(

"appointments",

JSON.stringify(appointments)

);

}

/* ==========================================
RESCHEDULE APPOINTMENT
========================================== */

function rescheduleAppointment(

id,

newDate,

newTime

){

let appointments=getAppointments();

appointments=appointments.map(item=>{

if(item.appointmentID===id){

item.date=newDate;

item.time=newTime;

item.status="Rescheduled";

}

return item;

});

localStorage.setItem(

"appointments",

JSON.stringify(appointments)

);

}

/* ==========================================
APPOINTMENT STATISTICS
========================================== */

function appointmentStats(){

const appointments=getAppointments();

const total=appointments.length;

const confirmed=

appointments.filter(

a=>a.status==="Confirmed"

).length;

const cancelled=

appointments.filter(

a=>a.status==="Cancelled"

).length;

const rescheduled=

appointments.filter(

a=>a.status==="Rescheduled"

).length;

console.table({

Total:total,

Confirmed:confirmed,

Cancelled:cancelled,

Rescheduled:rescheduled

});

}

/* ==========================================
PRINT LATEST APPOINTMENT
========================================== */

function printLatestAppointment(){

const appointments=getAppointments();

if(appointments.length===0){

alert("No appointments found.");

return;

}

printAppointmentReceipt(

appointments[appointments.length-1]

);

}

/* ==========================================
WHATSAPP CONFIRMATION
========================================== */

function sendWhatsAppConfirmation(appointment){

const message =

`🦷 *Shri Krishna Dental Care*

✅ Appointment Confirmed

👤 Name : ${appointment.patientName}

🆔 ID : ${appointment.appointmentID}

👨‍⚕️ Doctor : ${appointment.doctor}

🦷 Treatment : ${appointment.treatment}

📅 Date : ${appointment.date}

⏰ Time : ${appointment.time}

📍 Shri Krishna Dental Care
Budi Barlai, Kshipra, Indore

Thank you for choosing us. 😊`;

const url =
`https://wa.me/91${appointment.phone}?text=${encodeURIComponent(message)}`;

window.open(url,"_blank");

}

/* ==========================================
AUTO SAVE FORM
========================================== */

function autoSaveDraft(){

const form={

patientName:
document.getElementById("patientName")?.value || "",

patientPhone:
document.getElementById("patientPhone")?.value || "",

patientEmail:
document.getElementById("patientEmail")?.value || "",

doctor:
document.getElementById("doctor")?.value || "",

appointmentDate:
document.getElementById("appointmentDate")?.value || "",

treatment:
document.getElementById("treatment")?.value || "",

notes:
document.getElementById("notes")?.value || ""

};

localStorage.setItem(
"appointmentDraft",
JSON.stringify(form)
);

}

/* ==========================================
RESTORE DRAFT
========================================== */

function restoreDraft(){

const draft=
JSON.parse(
localStorage.getItem("appointmentDraft")
);

if(!draft) return;

if(document.getElementById("patientName"))
document.getElementById("patientName").value=draft.patientName;

if(document.getElementById("patientPhone"))
document.getElementById("patientPhone").value=draft.patientPhone;

if(document.getElementById("patientEmail"))
document.getElementById("patientEmail").value=draft.patientEmail;

if(document.getElementById("doctor"))
document.getElementById("doctor").value=draft.doctor;

if(document.getElementById("appointmentDate"))
document.getElementById("appointmentDate").value=draft.appointmentDate;

if(document.getElementById("treatment"))
document.getElementById("treatment").value=draft.treatment;

if(document.getElementById("notes"))
document.getElementById("notes").value=draft.notes;

}

/* ==========================================
CLEAR DRAFT
========================================== */

function clearDraft(){

localStorage.removeItem(
"appointmentDraft"
);

}

/* ==========================================
AUTO SAVE EVENTS
========================================== */

document.addEventListener("DOMContentLoaded",()=>{

restoreDraft();

document.querySelectorAll(

"#appointmentForm input,#appointmentForm select,#appointmentForm textarea"

).forEach(input=>{

input.addEventListener(

"input",

autoSaveDraft

);

});

});

/* ==========================================
UPDATE saveAppointment()
========================================== */

/*
Inside saveAppointment()
after localStorage.setItem()

Add these 2 lines

clearDraft();

sendWhatsAppConfirmation(appointment);

*/

/* ==========================================
LOADING BUTTON
========================================== */

function showLoading(button){

if(!button) return;

button.disabled=true;

button.dataset.originalText=button.innerHTML;

button.innerHTML=`
<span class="spinner-border spinner-border-sm me-2"></span>
Booking...
`;

}

function hideLoading(button){

if(!button) return;

button.disabled=false;

button.innerHTML=
button.dataset.originalText ||
"Book Appointment";

}

/* ==========================================
SUCCESS TOAST
========================================== */

function showToast(message){

const toast=document.createElement("div");

toast.style.position="fixed";
toast.style.top="20px";
toast.style.right="20px";
toast.style.zIndex="99999";
toast.style.background="#2ECC71";
toast.style.color="#fff";
toast.style.padding="15px 22px";
toast.style.borderRadius="10px";
toast.style.boxShadow="0 10px 25px rgba(0,0,0,.2)";
toast.style.fontWeight="600";

toast.innerText=message;

document.body.appendChild(toast);

setTimeout(()=>{

toast.remove();

},3000);

}

/* ==========================================
FINAL INITIALIZATION
========================================== */

console.log("=================================");
console.log("Appointment System Loaded");
console.log("Shri Krishna Dental Care");
console.log("Version : 1.0");
console.log("=================================");