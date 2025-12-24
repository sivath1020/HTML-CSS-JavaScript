


let stepIndex = 0;
const steps = document.querySelectorAll(".step");
const indicators = document.querySelectorAll(".step-indicator");
const bondText = document.getElementById("bondText");
const successCard = document.getElementById("successCard");

const data = {};

function showStep(){
  steps.forEach((s,i)=>s.classList.toggle("active", i===stepIndex));
  indicators.forEach((ind,i)=>ind.classList.toggle("active", i===stepIndex));
}

function nextStep(){
  if(stepIndex === 0){
    data.amount = document.getElementById("amount").value;
    data.type = document.getElementById("type").value;
    data.reason = document.getElementById("reason").value;

    // if(!data.amount || !data.type || !data.reason){
    //   alert("Fill all loan details");
    //   return;
    // }
  }

  if(stepIndex === 1){
    data.name = document.getElementById("name").value;
    data.account = document.getElementById("account").value;
    data.ifsc = document.getElementById("ifsc").value;

    // if(!data.name || !data.account || !data.ifsc){
    //   alert("Fill all bank details");
    //   return;
    // }

    generateAgreement();
  }

  stepIndex++;
  showStep();
}

function generateAgreement(){
  bondText.innerHTML = `
    <b>LOAN AGREEMENT</b><br><br>

    This agreement is made between <b>Money View Financial Services</b>
    and <b>${data.name}</b>.

    <br><br>
    Loan Amount: <b>₹${data.amount}</b><br>
    Applicant Type: <b>${data.type}</b><br>
    Reason: <b>${data.reason}</b>

    <br><br>
    Bank Details:
    <ul>
      <li>Account Number: ${data.account}</li>
      <li>IFSC Code: ${data.ifsc}</li>
    </ul>

    The borrower agrees to repay the loan as per the agreed terms.
  `;
}

function approveLoan(){
  steps.forEach(s=>s.classList.remove("active"));
  document.querySelector(".loan-steps").style.display = "none";
  successCard.classList.remove("hide");
}

function goHome(){
  window.location.href = "index.html";
}


function downloadBond() {
  const bondText = document.getElementById('bondText').innerText;
  const blob = new Blob([bondText], { type: 'text/plain' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'Loan_Agreement.txt';
  link.click();
  URL.revokeObjectURL(link.href); // clean up
}






function goHome(){ window.scrollTo({top:0, behavior:"smooth"}); }
function scrollToSection(id){
  const section = document.getElementById(id);
  if(section) section.scrollIntoView({behavior:"smooth"});
  else alert(id + " section not found");
}

// ===== MODAL HANDLING =====
function openLogin() {
  document.getElementById("loginModal").style.display = "flex";
}

function openRegister() {
  document.getElementById("registerModal").style.display = "flex";
}

function closeModal() {
  document.getElementById("loginModal").style.display = "none";
  document.getElementById("registerModal").style.display = "none";
}

// Close modal when clicking outside modal box
window.onclick = function (event) {
  const loginModal = document.getElementById("loginModal");
  const registerModal = document.getElementById("registerModal");

  if (event.target === loginModal) loginModal.style.display = "none";
  if (event.target === registerModal) registerModal.style.display = "none";
};

// ===== LOGIN =====
function login(event) {
  event.preventDefault(); // prevent page reload
  const email = document.querySelector("#loginModal input[type='email']").value;
  const password = document.querySelector("#loginModal input[type='password']").value;

  if (!email || !password) {
    alert("Please fill all fields");
    return;
  }

  alert("Login Successful (Demo)\nEmail: " + email);
  closeModal();
}

// ===== REGISTER =====
function register(event) {
  event.preventDefault(); // prevent page reload
  const inputs = document.querySelectorAll("#registerModal input");
  const [name, phone, email, password] = Array.from(inputs).map(i => i.value);

  if (!name || !phone || !email || !password) {
    alert("Please fill all fields");
    return;
  }

  alert("Registration Successful (Demo)\nName: " + name);
  closeModal();
}
