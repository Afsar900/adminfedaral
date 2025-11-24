import { collection, query, orderBy, onSnapshot } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js";
import { db } from "../firebase/app.js";

const userTable = document.getElementById("user-table");
const totalUsers = document.getElementById("totalusers");
const todayCount = document.getElementById("todaycount");
const refreshBtn = document.getElementById("refreshbtn");

function renderRow(d) {
    const createdAt = d.createdAt?.toDate ? d.createdAt.toDate() : new Date();
    return `
        <tr>
            <td>${d.user || ""}</td>
            <td>${d.text || ""}</td>
            <td>${d.mobile || ""}</td>
            <td>${createdAt.toLocaleString()}</td>
        </tr>
    `;
}

function loadAll() {
    const q = query(collection(db, "user_submissions"), orderBy("createdAt", "desc"));

    onSnapshot(q, (snap) => {
        let html = "";
        let total = 0;
        let today = 0;

        snap.forEach((doc) => {
            const data = doc.data();
            html += renderRow(data);
            total++;

            const t = data.createdAt?.toDate ? data.createdAt.toDate() : new Date();
            const now = new Date();

            if (
                t.getDate() === now.getDate() &&
                t.getMonth() === now.getMonth() &&
                t.getFullYear() === now.getFullYear()
            ) {
                today++;
            }
        });

        userTable.innerHTML = html;
        totalUsers.textContent = total;
        todayCount.textContent = today;
    });
}

refreshBtn.addEventListener("click", loadAll);

loadAll();