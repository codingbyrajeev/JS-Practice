const jobs = [
  "Assam Police Constable Recruitment 2026",
  "ADRE Grade 3 and Grade 4 Exam",
  "Assam TET Primary Teacher Vacancy",
  "APSC Combined Competitive Exam",
  "DHS Assam Staff Nurse Recruitment"
];

const searchInput = document.querySelector("#searchInput");
const jobList= document.querySelector("#jobList");

searchInput.addEventListener("input", function(){
    jobList.innerHTML = ""; 

    const search = searchInput.value.toLowerCase();
    jobs.forEach(function(job){
        
        if(job.toLowerCase().includes(search)){
            const list= document.createElement("li");
            list.textContent =job;
            jobList.appendChild(list);
        }
    })
})



