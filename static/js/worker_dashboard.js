document.addEventListener("DOMContentLoaded", () => {

    firebase.auth().onAuthStateChanged(async (user) => {

        if (!user) {
            window.location.href = "/login";
            return;
        }

        loadComplaints();

    });

});

async function loadComplaints() {

    const container = document.getElementById("complaintsContainer");

    container.innerHTML = "";

    let pending = 0;
    let accepted = 0;
    let progress = 0;
    let resolved = 0;

    try {

        const snapshot = await db.collection("complaints")
            .orderBy("createdAt", "desc")
            .get();

        if (snapshot.empty) {

            container.innerHTML = `
                <div class="alert alert-info text-center">
                    No complaints found.
                </div>
            `;

            return;
        }

        snapshot.forEach(doc => {

            const c = doc.data();

            // Count complaints
            if (c.status === "Pending") pending++;
            else if (c.status === "Accepted") accepted++;
            else if (c.status === "In Progress") progress++;
            else if (c.status === "Resolved") resolved++;

            container.innerHTML += `

                <div class="card shadow-sm border-0 mb-4">

                    <div class="card-body">

                        <div class="d-flex justify-content-between">

                            <h4 class="fw-bold">
                                ${c.title}
                            </h4>

                            <span class="badge bg-primary">
                                ${c.status}
                            </span>

                        </div>

                        <hr>

                        <p>
                            <strong>Description:</strong><br>
                            ${c.description}
                        </p>

                        <p>
                            <strong>Department:</strong>
                            ${c.department}
                        </p>

                        <p>
                            <strong>Citizen:</strong>
                            ${c.userName}
                        </p>

                        <p>
                            <strong>Email:</strong>
                            ${c.userEmail}
                        </p>

                        <p>
                            <strong>Location:</strong>
                            ${c.location}
                        </p>

                        <p>
                            <strong>Assigned To:</strong>
                            ${c.assignedTo && c.assignedTo !== "" ? c.assignedTo : "Not Assigned"}
                        </p>

                        <div class="mt-4">

                            <button
                                class="btn btn-primary btn-sm me-2"
                                onclick="acceptComplaint('${doc.id}')">

                                Accept

                            </button>

                            <button
                                class="btn btn-warning btn-sm me-2"
                                onclick="updateStatus('${doc.id}','In Progress')">

                                In Progress

                            </button>

                            <button
                                class="btn btn-success btn-sm"
                                onclick="updateStatus('${doc.id}','Resolved')">

                                Resolve

                            </button>

                        </div>

                    </div>

                </div>

            `;

        });

        // Dashboard Statistics
        document.getElementById("pendingCount").innerText = pending;

        document.getElementById("progressCount").innerText = progress;

        document.getElementById("resolvedCount").innerText = resolved;

        document.getElementById("points").innerText = resolved * 10;

    }

    catch (err) {

        console.error(err);

        container.innerHTML = `
            <div class="alert alert-danger">
                ${err.message}
            </div>
        `;

    }

}

async function acceptComplaint(id) {

    const user = firebase.auth().currentUser;

    if (!user) return;

    try {

        await db.collection("complaints")
            .doc(id)
            .update({

                assignedTo: user.uid,
                status: "Accepted"

            });

        loadComplaints();

    }

    catch (err) {

        alert(err.message);

    }

}

async function updateStatus(id, status) {

    try {

        await db.collection("complaints")
            .doc(id)
            .update({

                status: status

            });

        loadComplaints();

    }

    catch (err) {

        alert(err.message);

    }

}