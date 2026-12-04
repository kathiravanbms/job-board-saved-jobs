const list = document.getElementById("jobs");
const savedList = document.getElementById("saved");
const search = document.getElementById("search");

async function show(query = "") {
  const res = await fetch(`/api/jobs?q=${encodeURIComponent(query)}`);
  const jobs = await res.json();
  list.innerHTML = "";
  for (const job of jobs) {
    const li = document.createElement("li");
    li.textContent = `${job.title} at ${job.company}, ${job.location}. Rs ${job.stipend.toLocaleString("en-IN")} a month.`;
    const save = document.createElement("button");
    save.textContent = "Save";
    save.addEventListener("click", async () => {
      await fetch("/api/saved", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ jobId: job.id }),
      });
      showSaved();
    });
    li.append(save);
    list.append(li);
  }
}

async function showSaved() {
  const res = await fetch("/api/saved");
  const saved = await res.json();
  const jobs = await (await fetch("/api/jobs")).json();
  const savedJobs = saved.map((id) => jobs.find((j) => j.id === id)).filter(Boolean);
  savedList.innerHTML = "";
  for (const job of savedJobs) {
    const li = document.createElement("li");
    li.textContent = `${job.title} at ${job.company}, ${job.location}. Rs ${job.stipend.toLocaleString("en-IN")} a month.`;
    const remove = document.createElement("button");
    remove.textContent = "Remove";
    remove.addEventListener("click", async () => {
      await fetch(`/api/saved/${job.id}`, { method: "DELETE" });
      showSaved();
    });
    li.append(remove);
    savedList.append(li);
  }
}

search.addEventListener("input", () => show(search.value));
show();
showSaved();
