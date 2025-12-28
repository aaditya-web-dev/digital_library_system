// document.addEventListener("DOMContentLoaded", () => {
//   const accessToken = localStorage.getItem("access");

//   if (!accessToken) {
//     alert("You must be logged in to view this page.");
//     window.location.href = "login.html";
//     return;
//   }

//   loadBooks(accessToken);
//   loadRequestHistory(accessToken);
//   setupRequestForm(accessToken);
// });

// // Load books for dropdown
// async function loadBooks(accessToken) {
//   try {
//     const response = await fetch("http://127.0.0.1:8000/api/books/", {
//       headers: {
//         "Authorization": `Bearer ${accessToken}`
//       }
//     });

//     const data = await response.json();
//     if (!response.ok) throw new Error(data.detail || "Failed to load books.");

//     const bookSelect = document.getElementById("bookSelect");
//     bookSelect.innerHTML = '<option value="">-- Choose a book --</option>';

//     data.data.forEach(book => {
//       const option = document.createElement("option");
//       option.value = book.id;
//       option.textContent = book.title;
//       bookSelect.appendChild(option);
//     });
//   } catch (error) {
//     console.error("Error loading books:", error);
//     alert("⚠️ Failed to load books.");
//   }
// }

// // Load request history
// async function loadRequestHistory(accessToken) {
//   try {
//     const response = await fetch("http://127.0.0.1:8000/api/book-requests/", {
//       headers: {
//         "Authorization": `Bearer ${accessToken}`
//       }
//     });

//     const data = await response.json();
//     if (!response.ok) throw new Error(data.detail || "Failed to load request history.");

//     const tableBody = document.getElementById("requestTableBody");
//     tableBody.innerHTML = "";

//     data.data.forEach(req => {
//       const row = document.createElement("tr");

//       const returnBtn = (!req.is_returned && req.is_approved)
//         ? `<button onclick="returnBook(${req.id})">🔁 Return</button>`
//         : "";

//       // ✅ PDF link visible only if approved and pdf_url exists
//       const BACKEND_BASE_URL = "http://127.0.0.1:8000";
//       const pdfUrl = req.pdf_url
//         ? (req.pdf_url.startsWith('http') ? req.pdf_url : BACKEND_BASE_URL + req.pdf_url)
//         : null;

//       const pdfLink = (req.is_approved && !req.is_returned && pdfUrl)
//         ? `<button class="btn-link" onclick="openPdfViewer('${pdfUrl}')">📖 View</button>`
//         : `<span class="status-badge status-pending">Locked</span>`;



//       // const pdfLink = (req.is_approved && !req.is_returned && req.pdf_url)
//       //   ? `<a href="${req.pdf_url.startsWith('http') ? req.pdf_url : BACKEND_BASE_URL + req.pdf_url}" target="_blank" class="btn-link">📖 Read</a>`
//       //   : `<span class="status-badge status-pending">Locked</span>`;
//       // // const pdfLink = (req.is_approved && req.pdf_url)
//       //   ? `<a href="${req.pdf_url}" target="_blank" class="btn-link">📖 Read</a>`
//       //   : `<span class="status-badge status-pending">Locked</span>`;


//       // const fullPdfUrl = req.pdf_url.startsWith("http")
//       //   ? req.pdf_url
//       //   : BACKEND_BASE_URL + req.pdf_url;

//       // const pdfLink = (req.is_approved && !req.is_returned && req.pdf_url)
//       //   ? `<a href="secure_viewer.html?file=${encodeURIComponent(fullPdfUrl)}&user=${encodeURIComponent(localStorage.getItem('username') || 'User')}" class="btn-link">📖 Read</a>`
//       //   : `<span class="status-badge status-pending">Locked</span>`;


//       row.innerHTML = `
//         <td>${req.book_title || "Unknown"}</td> 
//         <td>${req.is_approved ? "✅ Approved" : "⏳ Pending"}</td>
//         <td>${req.requested_at?.slice(0, 10) || "-"}</td>
//         <td>${req.approved_at?.slice(0, 10) || "-"}</td>
//         <td>${req.return_due_date?.slice(0, 10) || "-"}</td>
//         <td>${req.is_returned ? "✔️" : "❌"}</td>
      
//         <td>${pdfLink}</td>
        
//       `;
//       tableBody.appendChild(row);
//     });
//   } catch (error) {
//     console.error("Error loading request history:", error);
//     alert("⚠️ Failed to load request history.");
//   }
// }

// // Handle book request submission
// function setupRequestForm(accessToken) {
//   const form = document.getElementById("requestForm");
//   form.addEventListener("submit", async (e) => {
//     e.preventDefault();

//     const bookId = document.getElementById("bookSelect").value;
//     if (!bookId) {
//       alert("Please select a book.");
//       return;
//     }

//     try {
//       const response = await fetch("http://127.0.0.1:8000/api/book-requests/", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           "Authorization": `Bearer ${accessToken}`
//         },
//         body: JSON.stringify({ book: bookId })
//       });

//       const data = await response.json();
//       if (!response.ok) throw new Error(data.detail || "Failed to request book.");

//       alert("✅ Book requested successfully!");
//       loadRequestHistory(accessToken);
//     } catch (error) {
//       console.error("Error requesting book:", error);
//       alert("⚠️ Could not request book.");
//     }
//   });
// }

// // ✅ Return Book Function
// async function returnBook(id) {
//   const accessToken = localStorage.getItem("access");
//   if (!confirm("Are you sure you want to return this book?")) return;

//   try {
//     const response = await fetch(`http://127.0.0.1:8000/api/book-requests/${id}/return/`, {
//       method: "PATCH",
//       headers: {
//         "Authorization": `Bearer ${accessToken}`,
//         "Content-Type": "application/json",
//       }
//     });

//     const result = await response.json();

//     if (!response.ok || !result.success) {
//       alert(result.message || "Failed to return book.");
//     } else {
//       alert("✅ Book returned successfully.");
//       loadRequestHistory(accessToken);
//     }
//   } catch (error) {
//     console.error("Error returning book:", error);
//     alert("Something went wrong.");
//   }
// }
// function openPdfViewer(url) {
//   document.getElementById("pdfFrame").src = url;
//   document.getElementById("pdfViewerModal").classList.remove("hidden");

//   document.querySelector('.pdf-content').requestFullscreen().catch(() => {});

// }

// function closePdfViewer() {
//   document.getElementById("pdfViewerModal").classList.add("hidden");
//   document.getElementById("pdfFrame").src = "";
// }
// // Logout
// function logout() {
//   localStorage.removeItem("access");
//   localStorage.removeItem("refresh");
//   window.location.href = "login.html";
// }


/* ---------------- SECURITY SCRIPT ---------------- */

// Disable Right Click
document.addEventListener("contextmenu", (e) => e.preventDefault());

// Block Print, Save, DevTools, Ctrl+P, Ctrl+S etc.
document.addEventListener("keydown", function (e) {
  const blocked = ["p", "s", "u", "i", "j", "o", "c"];
  if (e.ctrlKey && blocked.includes(e.key.toLowerCase())) {
    e.preventDefault();
    alert("⚠️ Action Disabled for Security");
    closePdfViewer();
    return false;
  }

  // Disable PrintScreen
  if (e.key === "PrintScreen") {
    e.preventDefault();
    navigator.clipboard.writeText("");
    alert("⚠️ Screenshot Blocked");
    closePdfViewer();
  }

  // Escape closes viewer
  if (e.key === "Escape") closePdfViewer();
});

// Force empty clipboard if screenshot key captured
document.addEventListener("keyup", function (e) {
  if (e.key === "PrintScreen") navigator.clipboard.writeText("");
});

/* ---------------- FRONT-END DATA HANDLING ---------------- */

const BACKEND_BASE_URL = "http://127.0.0.1:8000";

document.addEventListener("DOMContentLoaded", () => {
  const token = localStorage.getItem("access");

  if (!token) {
    alert("Login required!");
    location.href = "login.html";
    return;
  }

  loadBooks(token);
  loadRequestHistory(token);
  setupRequestForm(token);
});

/* Load books */
async function loadBooks(token) {
  try {
    const res = await fetch(`${BACKEND_BASE_URL}/api/books/`, {
      headers: { "Authorization": `Bearer ${token}` }
    });

    const data = await res.json();
    if (!res.ok) throw new Error();

    const select = document.getElementById("bookSelect");
    select.innerHTML = `<option value="">-- Select a Book --</option>`;

    data.data.forEach(b => {
      select.innerHTML += `<option value="${b.id}">${b.title}</option>`;
    });

  } catch {
    alert("❌ Failed to load books");
  }
}

/* Load request history */
async function loadRequestHistory(token) {
  try {
    const res = await fetch(`${BACKEND_BASE_URL}/api/book-requests/`, {
      headers: { "Authorization": `Bearer ${token}` }
    });

    const data = await res.json();
    if (!res.ok) throw new Error();

    const tbody = document.getElementById("requestTableBody");
    tbody.innerHTML = "";

    data.data.forEach(r => {
      const pdfUrl = r.pdf_url ? (r.pdf_url.startsWith("http") ? r.pdf_url : BACKEND_BASE_URL + r.pdf_url) : null;

      const pdfButton = (r.is_approved && !r.is_returned && pdfUrl)
        ? `<button onclick="openPdfViewer('${pdfUrl}')" class="btn-link">📖 View</button>`
        : `<span style="color:red;">🔒 Locked</span>`;

      const returnBtn = (r.is_approved && !r.is_returned)
        ? `<button onclick="returnBook(${r.id})" class="btn-link">🔁 Return</button>`
        : "-";

      tbody.innerHTML += `
        <tr>
          <td>${r.book_title}</td>
          <td>${r.is_approved ? "✔ Approved" : "⏳ Pending"}</td>
          <td>${r.requested_at?.slice(0, 10) || "-"}</td>
          <td>${r.return_due_date?.slice(0, 10) || "-"}</td>
          <td>${pdfButton}</td>
        </tr>`;
    });

  } catch {
    alert("⚠️ Failed to load history");
  }
}

/* Request Form */
function setupRequestForm(token) {
  document.getElementById("requestForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const book = document.getElementById("bookSelect").value;
    if (!book) return alert("Select a book!");

    try {
      const res = await fetch(`${BACKEND_BASE_URL}/api/book-requests/`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ book })
      });

      if (!res.ok) throw new Error();

      alert("📌 Request submitted!");
      loadRequestHistory(token);

    } catch {
      alert("⚠️ Could not submit");
    }
  });
}

/* Return Book */
async function returnBook(id) {
  if (!confirm("Return this book?")) return;

  const token = localStorage.getItem("access");

  const res = await fetch(`${BACKEND_BASE_URL}/api/book-requests/${id}/return/`, {
    method: "PATCH",
    headers: { "Authorization": `Bearer ${token}` }
  });

  if (res.ok) {
    alert("✔ Returned successfully");
    loadRequestHistory(token);
  } else {
    alert("❌ Return failed");
  }
}

/* PDF Viewer */
function openPdfViewer(url) {
  document.getElementById("pdfFrame").src = url + "#toolbar=0&navpanes=0";
  document.getElementById("pdfViewerModal").classList.remove("hidden");

  // Auto Fullscreen
  document.querySelector(".pdf-content").requestFullscreen().catch(() => {});
}

function closePdfViewer() {
  document.getElementById("pdfViewerModal").classList.add("hidden");
  document.getElementById("pdfFrame").src = "";
}

/* Logout */
function logout() {
  localStorage.clear();
  location.href = "login.html";
}