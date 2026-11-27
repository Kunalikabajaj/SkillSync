let students = [
    {
        name: "Aarav Sharma",
        email: "aarav@example.com",
        teach: "Python",
        learn: "Graphic Design",
        about: "First-year student interested in programming and problem solving."
    },
    {
        name: "Riya Mehta",
        email: "riya@example.com",
        teach: "Graphic Design",
        learn: "Photography",
        about: "Creative learner who enjoys designing posters and digital art."
    },
    {
        name: "Kabir Malhotra",
        email: "kabir@example.com",
        teach: "Photography",
        learn: "Web Development",
        about: "Interested in photography, editing and creative projects."
    },
    {
        name: "Ananya Verma",
        email: "ananya@example.com",
        teach: "Web Development",
        learn: "Python",
        about: "Learning HTML and JavaScript and building small websites."
    },
    {
        name: "Ishita Kapoor",
        email: "ishita@example.com",
        teach: "Public Speaking",
        learn: "Video Editing",
        about: "Enjoys presentations, communication and college events."
    },
    {
        name: "Dev Khanna",
        email: "dev@example.com",
        teach: "Video Editing",
        learn: "Digital Marketing",
        about: "Interested in content creation and editing."
    },
    {
        name: "Meera Joshi",
        email: "meera@example.com",
        teach: "Excel",
        learn: "Python",
        about: "Enjoys working with data and learning new technical skills."
    },
    {
        name: "Rehan Ali",
        email: "rehan@example.com",
        teach: "Digital Marketing",
        learn: "Graphic Design",
        about: "Interested in social media, branding and marketing."
    },
    {
        name: "Sana Gupta",
        email: "sana@example.com",
        teach: "Content Writing",
        learn: "Public Speaking",
        about: "Loves writing articles and creating meaningful content."
    },
    {
        name: "Arjun Singh",
        email: "arjun@example.com",
        teach: "HTML",
        learn: "Video Editing",
        about: "Beginner web developer interested in creative technology."
    }
];

function getCurrentUser() {
    return localStorage.getItem("currentUser");
}


function registerUser(event) {
    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim().toLowerCase();
    let password = document.getElementById("password").value;

    if (localStorage.getItem("user_" + email) !== null) {
        alert("An account with this email already exists.");
        return;
    }

    localStorage.setItem("user_" + email, name);
    localStorage.setItem("password_" + email, password);

    alert("Registration successful! Please login.");
    window.location.href = "login.html";
}

function loginUser(event) {
    event.preventDefault();

    let email = document.getElementById("email").value.trim().toLowerCase();
    let password = document.getElementById("password").value;

    let savedName = localStorage.getItem("user_" + email);
    let savedPassword = localStorage.getItem("password_" + email);

    if (savedName !== null && savedPassword === password) {
        localStorage.setItem("currentUser", email);

        alert("Login successful!");
        window.location.href = "dashboard.html";
    } else { 
        alert("Incorrect email or password. Please sign up first.");
    }
}

function showWelcome() {
    let email = getCurrentUser();

    if (email === null) {
        window.location.href = "login.html";
        return;
    }

    let name = localStorage.getItem("user_" + email);
    document.getElementById("welcome").innerHTML = "Welcome, " + name + "!";
}

function logoutUser() {
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
}

function saveProfile(event) {
    event.preventDefault();

    let email = getCurrentUser();

    if (email === null) {
        window.location.href = "login.html";
        return;
    }

    let name = document.getElementById("profileName").value.trim();
    let about = document.getElementById("about").value.trim();

    localStorage.setItem("profileName_" + email, name);
    localStorage.setItem("about_" + email, about);

    alert("Profile saved successfully!");
}



function loadProfile() {
    let email = getCurrentUser();

    if (email === null) {
        window.location.href = "login.html";
        return;
    }

    let name = localStorage.getItem("profileName_" + email);
    let about = localStorage.getItem("about_" + email);

    document.getElementById("profileName").value =
        name || localStorage.getItem("user_" + email);

    document.getElementById("about").value = about || "";
}


function saveSkills(event) {
    event.preventDefault();

    let email = getCurrentUser();

    if (email === null) {
        window.location.href = "login.html";
        return;
    }

    let teach = document.getElementById("teach").value.trim();
    let learn = document.getElementById("learn").value.trim();

    localStorage.setItem("teach_" + email, teach);
    localStorage.setItem("learn_" + email, learn);

    alert("Your skills have been saved!");
    showSkills();
}

function loadSkills() {
    let email = getCurrentUser();

    if (email === null) {
        window.location.href = "login.html";
        return;
    }

    document.getElementById("teach").value =
        localStorage.getItem("teach_" + email) || "";

    document.getElementById("learn").value =
        localStorage.getItem("learn_" + email) || "";

    showSkills();
}

function showSkills() {
    let email = getCurrentUser();

    if (email === null) return;

    let teach = localStorage.getItem("teach_" + email);
    let learn = localStorage.getItem("learn_" + email);

    document.getElementById("savedSkills").innerHTML =
        "<h3>Your Skills</h3>" +
        "<p><b>Can Teach:</b> " + (teach || "Not added yet") + "</p>" +
        "<p><b>Want to Learn:</b> " + (learn || "Not added yet") + "</p>";
}

function createStudentCard(student) {
    return `
        <div class="student-card">
            <h3>${student.name}</h3>
            <p>${student.about}</p>
            <p><b>Can Teach:</b> ${student.teach}</p>
            <p><b>Wants to Learn:</b> ${student.learn}</p>
            <p><b>Email:</b> ${student.email}</p>
            <a href="mailto:${student.email}?subject=SkillSync%20Connection">
                Contact Student
            </a>
        </div>
    `;
}

function searchSkills(event) {
    event.preventDefault();

    let skill = document.getElementById("searchInput").value.trim().toLowerCase();

    let results = students.filter(function(student) {
        return student.teach.toLowerCase().includes(skill) ||
               student.learn.toLowerCase().includes(skill);
    });

    let output = document.getElementById("searchResults");

    if (results.length === 0) {
        output.innerHTML = "<p>No students found. Try another skill.</p>";
        return;
    }

    output.innerHTML = "";

    results.forEach(function(student) {
        output.innerHTML += createStudentCard(student);
    });
}

function showAllStudents() {
    let output = document.getElementById("allStudents");

    output.innerHTML = "";

    students.forEach(function(student) {
        output.innerHTML += createStudentCard(student);
    });
}

function showMatches(type = "all") {
    let email = getCurrentUser();

    if (email === null) {
        window.location.href = "login.html";
        return;
    }

    let myTeach = (localStorage.getItem("teach_" + email) || "").toLowerCase();
    let myLearn = (localStorage.getItem("learn_" + email) || "").toLowerCase();

    let results = students.filter(function(student) {
        if (type === "teach") {
            return myLearn !== "" &&
                   student.teach.toLowerCase().includes(myLearn);
        }

        if (type === "learn") {
            return myTeach !== "" &&
                   student.learn.toLowerCase().includes(myTeach);
        }

        return (myLearn !== "" &&
                student.teach.toLowerCase().includes(myLearn)) ||
               (myTeach !== "" &&
                student.learn.toLowerCase().includes(myTeach));
    });

    let output = document.getElementById("matchesList");

    if (results.length === 0) {
        output.innerHTML =
            "<p>No matches found for this option yet. Add your skills or try another option.</p>";
        return;
    }

    output.innerHTML = "";

    results.forEach(function(student) {
        output.innerHTML += createStudentCard(student);
    });
}

function submitFeedback(event) {
    event.preventDefault();

    let feedback = document.getElementById("feedback").value.trim();

    if (feedback === "") {
        alert("Please enter your feedback.");
        return;
    }

    alert("Thank you for your feedback!");
    event.target.reset();
}
