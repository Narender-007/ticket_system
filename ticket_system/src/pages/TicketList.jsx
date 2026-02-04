import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const ticketsData = [
  {
    id: 1,
    ticketNumber: "TCK-001",
    status: "Pending",
    description: "Login issue",
    assignedTo: "Support Team",
    createdBy: "Dilip",
    createdOn: "2025-01-01",
  },
  {
    id: 2,
    ticketNumber: "TCK-002",
    status: "Assigned",
    description: "Payment failed",
    assignedTo: "Finance",
    createdBy: "Rahul",
    createdOn: "2025-01-02",
  },
  {
    id: 3,
    ticketNumber: "TCK-003",
    status: "Resolved",
    description: "UI Bug",
    assignedTo: "Frontend",
    createdBy: "Anita",
    createdOn: "2025-01-03",
  },
];

const ITEMS_PER_PAGE = 5;

function TicketsList() {
  const [currentPage, setCurrentPage] = useState(1);
  const [tickets, setTickets] = useState([]);
  const navigate = useNavigate();

  // write here get the ticket details from the ticketsData array based on pagination using api ticket 
  useEffect(() => {
    fetch("http://localhost:8000/tickets", {
      headers: {
        "Authorization": `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch tickets");
        return res.json();
      })
      .then((data) => setTickets(data))
      .catch((err) => console.error(err));
  }, []);
  


  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedData = tickets.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const totalPages = Math.ceil(ticketsData.length / ITEMS_PER_PAGE);

  return (
    <div className="bg-white rounded shadow mt-6">

      {/* Header */}
      <div className="p-4 border-b flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
        <h2 className="text-lg font-semibold">🎟️ Tickets List</h2>

        <button
          onClick={() => navigate("/dashboard/new-ticket")}
          className="bg-blue-600 text-white px-4 py-2 rounded text-sm w-full sm:w-auto"
        >
          + New Ticket
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-[900px] w-full text-sm text-left">
          <thead className="bg-gray-100 text-gray-600">
            <tr>
              <th className="p-3">S.No</th>
              <th className="p-3">Ticket No</th>
              <th className="p-3">Status</th>
              <th className="p-3">Description</th>

              {/* Hidden on mobile */}
              <th className="p-3 hidden md:table-cell">Assigned To</th>
              <th className="p-3 hidden md:table-cell">Created By</th>
              <th className="p-3 hidden lg:table-cell">Created On</th>

              <th className="p-3 text-center">View</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {paginatedData.map((tickets, index) => (
              <tr key={tickets.id} className="border-b hover:bg-gray-50">
                <td className="p-3">{startIndex + index + 1}</td>

                <td className="p-3 font-medium">{tickets.ticketNumber}</td>

                <td className="p-3">
                  <span
                    className={`px-2 py-1 rounded text-xs whitespace-nowrap ${
                      tickets.status === "Pending"
                        ? "bg-yellow-100 text-yellow-700"
                        : tickets.status === "Assigned"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {tickets.status}
                  </span>
                </td>

                <td className="p-3 max-w-[220px] truncate">
                  {tickets.description}
                </td>

                {/* Hidden on mobile */}
                <td className="p-3 hidden md:table-cell">
                  {tickets.assigned_to}
                </td>

                <td className="p-3 hidden md:table-cell">
                  {tickets.created_by}
                </td>

                <td className="p-3 hidden lg:table-cell">
                  {tickets.created_at}
                </td>

                <td className="p-3 text-center">
                  <button className="text-blue-600 hover:underline">
                    View
                  </button>
                </td>

                <td className="p-3 text-center">
                  <div className="flex flex-col sm:flex-row gap-2 justify-center">
                    <button className="text-green-600 hover:underline">
                      Edit
                    </button>
                    <button className="text-red-600 hover:underline">
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="p-4 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
        <p className="text-sm text-gray-500 text-center sm:text-left">
          Page {currentPage} of {totalPages}
        </p>

        <div className="flex justify-center gap-2">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Prev
          </button>

          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => p + 1)}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

export default TicketsList;
