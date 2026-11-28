let jobs = JSON.parse(localStorage.getItem("jobs") || "[]");

function addJob() {
  const companyEl = document.getElementById("company");
  const roleEl = document.getElementById("role");
  const statusEl = document.getElementById("status");
  
  const company = companyEl.value.trim();
  const role = roleEl.value.trim();
  const status = statusEl.value;

  if (!company || !role) {
    alert("Company & Role fill pannu bro!");
    return;
  }

  jobs.push({ company, role, status, date: new Date().toLocaleDateString() });
  localStorage.setItem("jobs", JSON.stringify(jobs));
  
  companyEl.value = "";
  roleEl.value = "";
  
  showJobs();
}

function deleteJob(index) {
  if(confirm("Delete pannidava bro?")) {
    jobs.splice(index, 1);
    localStorage.setItem("jobs", JSON.stringify(jobs));
    showJobs();
  }
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function showJobs() {
  const list = document.getElementById("jobList");
  if(!list) return; // id thappu na
  
  list.innerHTML = "";
  
  if(jobs.length === 0) {
    list.innerHTML = "<p style='text-align:center; opacity:0.6;'>Innum jobs add pannala bro!</p>";
    return;
  }

  jobs.forEach((job, i) => {
    list.innerHTML += `
      <div class="job-card">
        <div class="info">
          <b>${escapeHtml(job.company)}</b>
          <p>${escapeHtml(job.role)}</p>
        </div>
        <span class="badge ${job.status}">${job.status}</span>
        <button onclick="deleteJob(${i})" style="background:#ef4444; padding:6px 10px; margin-left:10px; border:none; color:white; border-radius:6px; cursor:pointer;">X</button>
      </div>
    `;
  });
}

// Page load aana aprom show pannu
document.addEventListener("DOMContentLoaded", showJobs);