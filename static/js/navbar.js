document.addEventListener("DOMContentLoaded", () => {

    const navbar = document.getElementById("navbarMenu");

    firebase.auth().onAuthStateChanged(async (user) => {

        // ================= NOT LOGGED IN =================

        if (!user) {

            navbar.innerHTML = `

                <li class="nav-item">
                    <a class="nav-link" href="/">Home</a>
                </li>

                <li class="nav-item">
                    <a class="nav-link" href="/explore">Explore</a>
                </li>

                <li class="nav-item">
                    <a class="nav-link" href="/leaderboard">Leaderboard</a>
                </li>

                <li class="nav-item">
                    <a class="nav-link" href="/about">About</a>
                </li>

                <li class="nav-item ms-3">
                    <a class="btn btn-primary" href="/login">
                        Login
                    </a>
                </li>

            `;

            return;
        }

        // ================= GET USER ROLE =================

        const userDoc = await db.collection("users")
            .doc(user.uid)
            .get();

        const data = userDoc.data();

        const role = data.role;

        // ================= CITIZEN =================

        if (role === "citizen") {

            navbar.innerHTML = citizenNavbar(data);

        }

        // ================= WORKER =================

        else if (role === "worker") {

            navbar.innerHTML = workerNavbar(data);

        }

        // ================= SOCIAL WORKER =================

        else if (role === "social_worker") {

            navbar.innerHTML = socialNavbar(data);

        }

        // ================= ADMIN =================

        else {

            navbar.innerHTML = adminNavbar(data);

        }

        document.getElementById("logoutBtn").onclick = async () => {

            await firebase.auth().signOut();

            window.location.href = "/";

        };

    });

});


// ========================= CITIZEN =========================

function citizenNavbar(user){

return `

<li class="nav-item">

<a class="nav-link" href="/">Home</a>

</li>

<li class="nav-item">

<a class="nav-link" href="/dashboard">

Dashboard

</a>

</li>

<li class="nav-item">

<a class="nav-link" href="/submit_complaint">

Submit Complaint

</a>

</li>

<li class="nav-item">

<a class="nav-link" href="/my_complaints">

My Complaints

</a>

</li>

<li class="nav-item">

<a class="nav-link" href="/leaderboard">

Leaderboard

</a>

</li>

<li class="nav-item dropdown ms-3">

<a class="nav-link dropdown-toggle d-flex align-items-center"

data-bs-toggle="dropdown">

<img

src="${user.photo}"

width="40"

height="40"

class="rounded-circle me-2">

${user.name}

</a>

<ul class="dropdown-menu dropdown-menu-end">

<li>

<a class="dropdown-item"

href="/profile">

Profile

</a>

</li>

<li>

<a class="dropdown-item"

href="/dashboard">

Dashboard

</a>

</li>

<li>

<hr>

</li>

<li>

<a class="dropdown-item text-danger"

id="logoutBtn"

href="#">

Logout

</a>

</li>

</ul>

</li>

`;

}


// ========================= WORKER =========================

function workerNavbar(user){

return `

<li class="nav-item">

<a class="nav-link"

href="/worker/dashboard">

Worker Dashboard

</a>

</li>

<li class="nav-item">

<a class="nav-link"

href="/leaderboard">

Leaderboard

</a>

</li>

<li class="nav-item dropdown ms-3">

<a class="nav-link dropdown-toggle d-flex align-items-center"

data-bs-toggle="dropdown">

<img

src="${user.photo}"

width="40"

height="40"

class="rounded-circle me-2">

${user.name}

</a>

<ul class="dropdown-menu dropdown-menu-end">

<li>

<a class="dropdown-item"

href="/worker/profile">

Profile

</a>

</li>

<li>

<a class="dropdown-item text-danger"

id="logoutBtn"

href="#">

Logout

</a>

</li>

</ul>

</li>

`;

}


// ========================= SOCIAL WORKER =========================

function socialNavbar(user){

return `

<li class="nav-item">

<a class="nav-link"

href="/social/dashboard">

Social Dashboard

</a>

</li>

<li class="nav-item dropdown ms-3">

<a class="nav-link dropdown-toggle d-flex align-items-center"

data-bs-toggle="dropdown">

<img

src="${user.photo}"

width="40"

height="40"

class="rounded-circle me-2">

${user.name}

</a>

<ul class="dropdown-menu dropdown-menu-end">

<li>

<a class="dropdown-item text-danger"

id="logoutBtn"

href="#">

Logout

</a>

</li>

</ul>

</li>

`;

}


// ========================= ADMIN =========================

function adminNavbar(user){

return `

<li class="nav-item">

<a class="nav-link"

href="/admin/dashboard">

Admin Dashboard

</a>

</li>

<li class="nav-item">

<a class="nav-link"

href="/admin/users">

Users

</a>

</li>

<li class="nav-item">

<a class="nav-link"

href="/admin/analytics">

Analytics

</a>

</li>

<li class="nav-item dropdown ms-3">

<a class="nav-link dropdown-toggle d-flex align-items-center"

data-bs-toggle="dropdown">

<img

src="${user.photo}"

width="40"

height="40"

class="rounded-circle me-2">

${user.name}

</a>

<ul class="dropdown-menu dropdown-menu-end">

<li>

<a class="dropdown-item text-danger"

id="logoutBtn"

href="#">

Logout

</a>

</li>

</ul>

</li>

`;

}