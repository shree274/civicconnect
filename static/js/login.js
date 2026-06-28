document.addEventListener("DOMContentLoaded", () => {

    const googleBtn = document.getElementById("googleLogin");

    if (!googleBtn) return;

    googleBtn.addEventListener("click", async () => {

        try {

            const provider = new firebase.auth.GoogleAuthProvider();

            const result = await auth.signInWithPopup(provider);

            const user = result.user;

            // Check if user already exists
            const userRef = db.collection("users").doc(user.uid);

            const userDoc = await userRef.get();

            if (!userDoc.exists) {

                // New user
                await userRef.set({

                    uid: user.uid,

                    name: user.displayName,

                    email: user.email,

                    photo: user.photoURL,

                    phone: user.phoneNumber || "",

                    role: "citizen",

                    points: 0,

                    complaintsReported: 0,

                    complaintsResolved: 0,

                    createdAt: firebase.firestore.FieldValue.serverTimestamp()

                });

            } else {

                // Update latest profile information
                await userRef.set({

                    name: user.displayName,

                    email: user.email,

                    photo: user.photoURL,

                    phone: user.phoneNumber || ""

                }, { merge: true });

            }

            // Read latest user data
            const updatedUser = await userRef.get();

            const role = updatedUser.data().role;

            alert("Welcome " + updatedUser.data().name);

            // Redirect according to role
            switch (role) {

                case "admin":

                    window.location.href = "/admin/dashboard";

                    break;

                case "worker":

                    window.location.href = "/worker/dashboard";

                    break;

                case "social_worker":

                    window.location.href = "/social/dashboard";

                    break;

                default:

                    window.location.href = "/dashboard";

                    break;

            }

        }

        catch (error) {

            console.error(error);

            alert(error.message);

        }

    });

});