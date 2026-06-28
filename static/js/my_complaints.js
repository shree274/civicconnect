document.addEventListener("DOMContentLoaded", () => {

    const container = document.getElementById("complaintsContainer");

    firebase.auth().onAuthStateChanged(async (user) => {

        if (!user) {
            window.location.href = "/login";
            return;
        }

        try {

            const snapshot = await db.collection("complaints")
                .where("userId", "==", user.uid)
                .orderBy("createdAt", "desc")
                .get();

            container.innerHTML = "";

            if (snapshot.empty) {

                container.innerHTML = `
                    <div class="alert alert-info">
                        You haven't submitted any complaints yet.
                    </div>
                `;

                return;
            }

            snapshot.forEach(doc => {

                const complaint = doc.data();

                container.innerHTML += `
                    <div class="card shadow-sm mb-3">

                        <div class="card-body">

                            <h5>${complaint.title}</h5>

                            <p>${complaint.description}</p>

                            <p><strong>Department:</strong> ${complaint.department}</p>

                            <p><strong>Status:</strong>
                                <span class="badge bg-warning">
                                    ${complaint.status}
                                </span>
                            </p>

                        </div>

                    </div>
                `;

            });

        } catch (err) {

            console.error(err);

            container.innerHTML = `
                <div class="alert alert-danger">
                    ${err.message}
                </div>
            `;

        }

    });

});