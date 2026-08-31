const tickets = [
    {
        id: "#TK-1048",
        customer: "Amaka Okoro",
        email: "amaka@email.com",
        initials: "AO",
        subject: "Payment was charged twice",
        priority: "High",
        status: "Open",
        message: "Hi, I noticed that my card was charged twice for the same order. Could you please help me check what happened?"
    },

    {
        id: "#TK-1047",
        customer: "Daniel Eze",
        email: "daniel@email.com",
        initials: "DE",
        subject: "Unable to reset password",
        priority: "Medium",
        status: "Pending",
        message: "I have tried resetting my password several times, but I haven't received the reset email yet."
    },

    {
        id: "#TK-1046",
        customer: "Sarah Williams",
        email: "sarah@email.com",
        initials: "SW",
        subject: "Order hasn't arrived",
        priority: "High",
        status: "Open",
        message: "My order was expected two days ago but it still hasn't arrived. Can you please check the delivery status?"
    },

    {
        id: "#TK-1045",
        customer: "Chinedu Obi",
        email: "chinedu@email.com",
        initials: "CO",
        subject: "Change delivery address",
        priority: "Low",
        status: "Resolved",
        message: "I needed to update the delivery address for my recent order. Thank you for helping me resolve this."
    },

    {
        id: "#TK-1044",
        customer: "Grace Adebayo",
        email: "grace@email.com",
        initials: "GA",
        subject: "Discount code isn't working",
        priority: "Medium",
        status: "Pending",
        message: "The discount code I received doesn't seem to work when I try to check out."
    },

    {
        id: "#TK-1043",
        customer: "Michael James",
        email: "michael@email.com",
        initials: "MJ",
        subject: "Request for refund",
        priority: "Low",
        status: "Resolved",
        message: "I would like to request a refund for my recent purchase. The item wasn't what I expected."
    }
];

let currentFilter = "all";

let currentTicket = null;

/* DISPLAY TICKETS */
function displayTickets(data) {

    const table =
        document.getElementById("ticketTable");

    if (data.length === 0) {

        table.innerHTML = `
            <tr>
                <td colspan="6" class="text-center py-4">
                    No tickets found.
                </td>
            </tr>
        `;

        return;
    }

    table.innerHTML = data.map(ticket => {

        return `

            <tr>

                <td>
                    <span class="ticket-id">
                        ${ticket.id}
                    </span>
                </td>

                <td>

                    <div class="customer-cell">

                        <div class="avatar">
                            ${ticket.initials}
                        </div>

                        <div>

                            <strong>
                                ${ticket.customer}
                            </strong>

                            <small>
                                ${ticket.email}
                            </small>

                        </div>

                    </div>

                </td>

                <td>
                    ${ticket.subject}
                </td>

                <td>

                    <span class="priority ${ticket.priority.toLowerCase()}">
                        ${ticket.priority}
                    </span>

                </td>

                <td>

                    <span class="status ${ticket.status.toLowerCase()}">
                        ${ticket.status}
                    </span>

                </td>

                <td class="text-end">

                    <button
                        class="view-ticket"
                        onclick="viewTicket('${ticket.id}')"
                        title="View ticket"
                    >
                        <i class="bi bi-arrow-up-right-circle"></i>
                    </button>

                </td>

            </tr>

        `;

    }).join("");

}


displayTickets(tickets);

/* FILTER */
function filterTickets(filter, button) {

    currentFilter = filter;

    document
        .querySelectorAll(".filter-btn")
        .forEach(btn => {

            btn.classList.remove("active");

        });

    button.classList.add("active");

    searchTickets();

}

/* SEARCH */
function searchTickets() {

    const search =
        document
            .getElementById("ticketSearch")
            .value
            .toLowerCase();

    const filtered =
        tickets.filter(ticket => {

            const matchesFilter =
                currentFilter === "all" ||
                ticket.status === currentFilter;

            const matchesSearch =
                ticket.customer
                    .toLowerCase()
                    .includes(search) ||

                ticket.subject
                    .toLowerCase()
                    .includes(search) ||

                ticket.id
                    .toLowerCase()
                    .includes(search);

            return matchesFilter && matchesSearch;

        });

    displayTickets(filtered);

}

/* VIEW TICKET */
function viewTicket(id) {

    const ticket =
        tickets.find(item => item.id === id);

    if (!ticket) return;

    currentTicket = ticket;

    document.getElementById("modalTicketId")
        .textContent = ticket.id;

    document.getElementById("modalTitle")
        .textContent = ticket.subject;

    document.getElementById("modalCustomer")
        .textContent = ticket.customer;

    document.getElementById("modalAvatar")
        .textContent = ticket.initials;

    document.getElementById("modalMessage")
        .textContent = ticket.message;

    document.getElementById("modalPriority")
        .textContent = ticket.priority;

    document.getElementById("modalStatus")
        .textContent = ticket.status;

    const modal =
        new bootstrap.Modal(
            document.getElementById("ticketModal")
        );

    modal.show();

}

/* RESOLVE TICKET */
function resolveCurrentTicket() {

    if (!currentTicket) return;

    currentTicket.status = "Resolved";

    displayTickets(tickets);

    const modal =
        bootstrap.Modal.getInstance(
            document.getElementById("ticketModal")
        );

    if (modal) {
        modal.hide();
    }

    alert(
        `${currentTicket.id} has been marked as resolved.`
    );

}

/* NEW TICKET */
function newTicket() {

    alert(
        "New ticket form would open here in a full support system."
    );

}

/* MOBILE SIDEBAR */
function toggleSidebar() {

    document
        .getElementById("sidebar")
        .classList.toggle("show");

}

/* CUSTOMER DATA */
const customers = [

    {
        name: "Amaka Okoro",
        email: "amaka@email.com",
        initials: "AO"
    },

    {
        name: "Daniel Eze",
        email: "daniel@email.com",
        initials: "DE"
    },

    {
        name: "Sarah Williams",
        email: "sarah@email.com",
        initials: "SW"
    },

    {
        name: "Chinedu Obi",
        email: "chinedu@email.com",
        initials: "CO"
    }

];

function displayCustomers() {

    const container =
        document.getElementById("customerList");

    container.innerHTML =
        customers.map(customer => {

            return `

                <div class="col-12 col-md-6 col-xl-3">

                    <div class="customer-box">

                        <div class="avatar">
                            ${customer.initials}
                        </div>

                        <div>

                            <strong>
                                ${customer.name}
                            </strong>

                            <small>
                                ${customer.email}
                            </small>

                        </div>

                    </div>

                </div>

            `;

        }).join("");

}

displayCustomers();