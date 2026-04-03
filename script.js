
let problems = JSON.parse(localStorage.getItem("problems")) || [];
 
if (problems.length === 0) {
    problems = [
        { id: 1, name: "Two Sum", difficulty: "Easy", tag: "Array", note: "Use hashmap", solved: false },
        { id: 2, name: "3Sum", difficulty: "Medium", tag: "Two Pointer", note: "Sort + 2 pointers", solved: false },
        { id: 3, name: "Longest Substring Without Repeating Characters", difficulty: "Medium", tag: "Sliding Window", note: "Two pointer", solved: false },
        { id: 4, name: "Median of Two Sorted Arrays", difficulty: "Hard", tag: "Binary Search", note: "Advanced binary search", solved: false }
    ];

    saveData();
}

 
function saveData() {
    localStorage.setItem("problems", JSON.stringify(problems));
}

 
function addProblem() {
    let name = document.getElementById("problemName").value.trim();
    let difficulty = document.getElementById("difficulty").value;
    let tag = document.getElementById("tag").value.trim() || "General";
    let note = document.getElementById("note").value.trim() || "No notes";

    if (!name) {
        alert("Enter problem name");
        return;
    }

    problems.push({
        id: Date.now(),
        name,
        difficulty,
        tag,
        note,
        solved: false
    });

    saveData();
    clearInputs();
    displayProblems();
    updateStats();
}

 
function clearInputs() {
    document.getElementById("problemName").value = "";
    document.getElementById("tag").value = "";
    document.getElementById("note").value = "";
}

 
function displayProblems() {
    let list = document.getElementById("problemList");
    let search = (document.getElementById("search")?.value || "").toLowerCase();
    let filter = document.getElementById("filter")?.value || "All";

    list.innerHTML = "";

    problems.forEach(p => {

        if (!p.name.toLowerCase().includes(search)) return;

        if (filter === "Solved" && !p.solved) return;
        if (filter === "Unsolved" && p.solved) return;

        let li = document.createElement("li");
        li.className = "problem-card";

        li.innerHTML = `
            <b>${p.name}</b> (${p.difficulty})
            <br>
            Tag: ${p.tag}
            <br>
            Note: ${p.note}
            <br><br>

            <button onclick="toggleSolved(${p.id})">
                ${p.solved ? "Unsolve" : "Solve"}
            </button>

            <button onclick="deleteProblem(${p.id})">Delete</button>
        `;

        list.appendChild(li);
    });
}
 
function toggleSolved(id) {
    problems = problems.map(p => {
        if (p.id === id) {
            return { ...p, solved: !p.solved };
        }
        return p;
    });

    saveData();
    displayProblems();
    updateStats();
}

 
function deleteProblem(id) {
    problems = problems.filter(p => p.id !== id);

    saveData();
    displayProblems();
    updateStats();
}

 
function updateStats() {
    let total = problems.length;
    let solved = problems.filter(p => p.solved).length;
    let progress = total ? ((solved / total) * 100).toFixed(1) : 0;

    document.getElementById("totalCard").innerText = `Total: ${total}`;
    document.getElementById("solvedCard").innerText = `Solved: ${solved}`;
    document.getElementById("progressCard").innerText = `Progress: ${progress}%`;

    // Weak topic analysis
    let topicCount = {};

    problems.forEach(p => {
        if (p.solved) {
            topicCount[p.tag] = (topicCount[p.tag] || 0) + 1;
        }
    });

    let weakest = "";
    let min = Infinity;

    for (let t in topicCount) {
        if (topicCount[t] < min) {
            min = topicCount[t];
            weakest = t;
        }
    }

    let recBox = document.getElementById("recommendationBox");

    if (weakest) {
        recBox.innerText = `⚠️ Weak Area: ${weakest} → Practice more`;
    } else {
        recBox.innerText = "No weak area detected 👍";
    }
}
 
document.addEventListener("input", displayProblems);
document.addEventListener("change", displayProblems);

 
displayProblems();
updateStats();
