firebase.auth().onAuthStateChanged(async (user) => {

    if (!user) {
        alert("Please login first.");
        window.location.href = "/login";
        return;
    }

    try {

        console.log("Logged in Email:", user.email);
        console.log("Logged in UID:", user.uid);

        const adminRef = db.collection("users").doc(user.uid);
        const adminDoc = await adminRef.get();

        if (!adminDoc.exists) {
            alert("User record not found in Firestore.");
            return;
        }

        const adminData = adminDoc.data();

        console.log("Firestore Data:", adminData);

        const role = (adminData.role || "").trim().toLowerCase();

        console.log("Role:", role);

        if (role !== "admin") {
            alert("Access Denied!");
            window.location.href = "/dashboard";
            return;
        }

        console.log("Admin verified");

        loadUsers();

    } catch (error) {

        console.error(error);
        alert(error.message);

    }

});


async function loadUsers() {

    const table = document.getElementById("usersTable");

    table.innerHTML = "";

    try {

        const snapshot = await db.collection("users").get();

        snapshot.forEach((doc) => {

            const data = doc.data();

            table.innerHTML += `

            <tr>

                <td>

                    <img
                        src="${data.photo || ''}"
                        width="50"
                        height="50"
                        class="rounded-circle">

                </td>

                <td>${data.name || ""}</td>

                <td>${data.email || ""}</td>

                <td>

                    <select
                        id="role_${doc.id}"
                        class="form-select">

                        <option value="citizen" ${data.role==="citizen"?"selected":""}>
                            Citizen
                        </option>

                        <option value="worker" ${data.role==="worker"?"selected":""}>
                            Worker
                        </option>

                        <option value="social_worker" ${data.role==="social_worker"?"selected":""}>
                            Social Worker
                        </option>

                        <option value="admin" ${data.role==="admin"?"selected":""}>
                            Admin
                        </option>

                    </select>

                </td>

                <td>

                    <button
                        class="btn btn-success"
                        onclick="updateRole('${doc.id}')">

                        Update

                    </button>

                </td>

            </tr>

            `;

        });

    }

    catch(error){

        console.error(error);

        alert(error.message);

    }

}


async function updateRole(uid){

    try{

        const role = document.getElementById("role_" + uid).value;

        await db.collection("users").doc(uid).update({

            role: role

        });

        alert("Role Updated Successfully.");

    }

    catch(error){

        console.error(error);

        alert(error.message);

    }

}