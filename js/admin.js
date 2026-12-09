
let allBookings = [];

// Load bookings from backend
async function loadBookings() {
    const tableBody = document.getElementById("bookingTableBody");

    tableBody.innerHTML = `
        <tr>
            <td colspan="10" class="text-center">Loading bookings...</td>
        </tr>
    `;

    try {
        const response = await fetch("/api/bookings");

        if (!response.ok) {
            throw new Error("Unable to load bookings.");
        }

        allBookings = await response.json();

        updateStatistics();
        displayBookings();

    } catch (error) {
        console.error("Loading error:", error);

        tableBody.innerHTML = `
            <tr>
                <td colspan="10" class="text-center text-danger">
                    Unable to load bookings. Check your server.
                </td>
            </tr>
        `;
    }
}

// Update dashboard statistics
function updateStatistics() {
    document.getElementById("totalBookings").textContent =
        allBookings.length;

    document.getElementById("pendingBookings").textContent =
        allBookings.filter(b => b.booking_status === "Pending").length;

    document.getElementById("confirmedBookings").textContent =
        allBookings.filter(b => b.booking_status === "Confirmed").length;

    document.getElementById("cancelledBookings").textContent =
        allBookings.filter(b => b.booking_status === "Cancelled").length;
}

// Display bookings in table
function displayBookings() {
    const tableBody = document.getElementById("bookingTableBody");

    const search = document.getElementById("searchInput")
        .value.toLowerCase().trim();

    const status = document.getElementById("statusFilter").value;

    const filteredBookings = allBookings.filter(booking => {
        const matchesSearch = [
            booking.customer_name,
            booking.phone,
            booking.destination
        ].some(value => String(value || "").toLowerCase().includes(search));

        const matchesStatus =
            !status || booking.booking_status === status;

        return matchesSearch && matchesStatus;
    });

    if (filteredBookings.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="10" class="text-center">
                    No bookings found.
                </td>
            </tr>
        `;
        return;
    }

    tableBody.innerHTML = filteredBookings.map(booking => {
        const statusClass = booking.booking_status.toLowerCase();

        return `
            <tr>
                <td>${booking.id}</td>
                <td>${escapeHTML(booking.customer_name)}</td>
                <td>${escapeHTML(booking.phone)}</td>
                <td>${escapeHTML(booking.destination)}</td>
                <td>${escapeHTML(booking.pickup_location)}</td>
                <td>${escapeHTML(booking.travel_date)}</td>
                <td>${booking.duration_days}</td>
                <td>Rs. ${Number(booking.total_amount).toLocaleString()}</td>

                <td>
                    <span class="status-badge status-${statusClass}">
                        ${escapeHTML(booking.booking_status)}
                    </span>
                </td>

                <td>
                    <select class="form-select form-select-sm mb-2"
                        onchange="updateBookingStatus(${booking.id}, this.value)">
                        <option value="Pending" ${booking.booking_status === "Pending" ? "selected" : ""}>Pending</option>
                        <option value="Confirmed" ${booking.booking_status === "Confirmed" ? "selected" : ""}>Confirmed</option>
                        <option value="Cancelled" ${booking.booking_status === "Cancelled" ? "selected" : ""}>Cancelled</option>
                    </select>

                    <button class="btn btn-sm btn-danger"
                        onclick="deleteBooking(${booking.id})">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    }).join("");
}

// Escape customer data before displaying it in HTML
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

// Update booking status
async function updateBookingStatus(id, status) {
    try {

        const csrfResponse = await fetch("/api/csrf-token");
const { token } = await csrfResponse.json();
        const response = await fetch(`/api/bookings/${id}/status`, {
            method: "PUT",
            headers: {
                 "Content-Type": "application/json",
    "x-csrf-token": token
            },
            body: JSON.stringify({
                booking_status: status
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Update failed.");
        }

        await loadBookings();
        showMessage("Booking status updated successfully!", "success");

    } catch (error) {
        console.error("Update error:", error);
        showMessage(error.message, "danger");
        await loadBookings();
    }
}

// Delete booking
async function deleteBooking(id) {
    const confirmed = confirm(
        `Are you sure you want to delete booking #${id}?`
    );

    if (!confirmed) return;

      try {
    const csrfResponse = await fetch("/api/csrf-token");
    const { token } = await csrfResponse.json();

    const response = await fetch(`/api/bookings/${id}`, {
        method: "DELETE",
        headers: {
            "x-csrf-token": token
        }
    });
    

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Deletion failed.");
        }

        await loadBookings();
        showMessage("Booking deleted successfully!", "success");

    } catch (error) {
        console.error("Delete error:", error);
        showMessage(error.message, "danger");
    }
}

// Display messages
function showMessage(message, type) {
    const messageElement = document.getElementById("message");

    messageElement.className = `mt-3 text-${type}`;
    messageElement.textContent = message;
}

// Search and filter listeners
document.getElementById("searchInput")
    .addEventListener("input", displayBookings);

document.getElementById("statusFilter")
    .addEventListener("change", displayBookings);

// Load bookings when dashboard opens
loadBookings();
// Admin logout
// Admin logout
document.getElementById("logoutButton").addEventListener("click", async function() {
    try {
        const csrfResponse = await fetch("/api/csrf-token");
        const { token } = await csrfResponse.json();

        const response = await fetch("/api/admin/logout", {
            method: "POST",
            headers: {
                "x-csrf-token": token
            }
        });

        if (!response.ok) {
            throw new Error("Unable to log out.");
        }

        window.location.href = "/login.html";

    } catch (error) {
        console.error("Logout error:", error);
        showMessage("Logout failed. Please try again.", "danger");
    }
});