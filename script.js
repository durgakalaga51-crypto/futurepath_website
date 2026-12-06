const careerForm = document.getElementById("careerForm");
const careerResult = document.getElementById("careerResult");

careerForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get student details
    const name = document.getElementById("studentName").value.trim();
    const branch = document.getElementById("branch").value;
    const interest = document.getElementById("interest").value;
    const marks = Number(document.getElementById("marks").value);

    if (!name || !branch || !interest ||
        !Number.isFinite(marks) || marks < 0 || marks > 100) {
        alert("Please enter valid student details.");
        return;
    }

    // Career recommendations
    let career = "";
    let skills = "";
    let opportunities = "";

    switch (interest) {

        case "software":
            career = "Software Developer";
            skills = "C, Java, Python and Problem Solving";
            opportunities = "Software and IT Companies";
            break;

        case "web":
            career = "Web Developer";
            skills = "HTML, CSS and JavaScript";
            opportunities = "Web Development Companies";
            break;

        case "government":
            career = "Government Employee";
            skills = "General Knowledge, Reasoning and Aptitude";
            opportunities = "Government Recruitment Exams";
            break;

        case "networking":
            career = "Network Administrator";
            skills = "Computer Networks and Troubleshooting";
            opportunities = "Networking and IT Support";
            break;
    }

    // Academic performance
    let performance = "";

    if (marks >= 75) {
        performance = "Good performance! Keep improving your skills.";
    } else if (marks >= 50) {
        performance = "Good effort! Focus on regular practice.";
    } else {
        performance = "Spend more time on basic concepts and revision.";
    }

    // Display career report
    careerResult.innerHTML = `
        <div class="result-card">

            <h2>Your FUTUREPATH Career Report</h2>

            <h3>Student Details</h3>
            <p><b>Name:</b> ${escapeHTML(name)}</p>
            <p><b>Branch:</b> ${escapeHTML(branch)}</p>
            <p><b>Interest:</b> ${escapeHTML(interest)}</p>
            <p><b>Marks:</b> ${marks}%</p>

            <h3>Recommended Career</h3>
            <p>${career}</p>

            <h3>Skills to Learn</h3>
            <p>${skills}</p>

            <h3>Future Opportunities</h3>
            <p>${opportunities}</p>

            <h3>Academic Feedback</h3>
            <p>${performance}</p>

            <h3>30-Day Action Plan</h3>
            <p>Days 1-7: Learn basic concepts.</p>
            <p>Days 8-14: Practice daily exercises.</p>
            <p>Days 15-21: Develop career-related skills.</p>
            <p>Days 22-30: Complete a mini project and revise.</p>

            <h3>Success Tips</h3>
            <p>1. Practice every day.</p>
            <p>2. Improve communication skills.</p>
            <p>3. Learn new technologies.</p>
            <p>4. Set clear career goals.</p>

            <h2>Your Future Starts With You!</h2>

            <button onclick="window.print()" class="btn">
                Print Career Report
            </button>

        </div>
    `;

    careerResult.scrollIntoView({ behavior: "smooth" });

});

// Safely display student-entered text
function escapeHTML(value) {
    return value.replace(/[&<>"']/g, function(char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char];
    });
}