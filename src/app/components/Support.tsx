import { useState } from "react";

export function Support() {
  const [activeTab, setActiveTab] = useState("tickets");
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedTicket, setSelectedTicket] = useState<number | null>(null);
  const [replyMessage, setReplyMessage] = useState("");

  const tickets = [
    { id: 1, agent: "Rahul Travels", email: "rahul@example.com", subject: "Payment gateway issue", message: "I'm unable to complete the payment. Getting an error 'Transaction failed'. Please help.", status: "Open", date: "Apr 26, 2026, 11:30 AM" },
    { id: 2, agent: "Goa Adventures", email: "goa@example.com", subject: "Need invoice copy", message: "Can you please send me the invoice for my last payment? I need it for accounting.", status: "Open", date: "Apr 26, 2026, 9:15 AM" },
    { id: 3, agent: "Jaipur Tours", email: "jaipur@example.com", subject: "Feature request", message: "Would be great if we could export customer data to CSV format.", status: "Resolved", date: "Apr 25, 2026, 3:45 PM" },
    { id: 4, agent: "Chennai Trips", email: "chennai@example.com", subject: "Login problem", message: "I forgot my password and the reset link is not working. Can you help?", status: "Open", date: "Apr 25, 2026, 1:20 PM" },
    { id: 5, agent: "Bangalore Trips", email: "blr@example.com", subject: "Billing query", message: "I was charged twice for the monthly subscription. Please check.", status: "Resolved", date: "Apr 24, 2026, 4:30 PM" },
  ];

  const filteredTickets = activeFilter === "all"
    ? tickets
    : tickets.filter(t => t.status.toLowerCase() === activeFilter);

  const selectedTicketData = tickets.find(t => t.id === selectedTicket);

  const callRequests = [
    { id: 1, agent: "Rahul Travels", email: "rahul@example.com", phone: "+91 98765 43210", reason: "Payment gateway integration help", preferredTime: "Apr 27, 2026, 2:00 PM", status: "Pending" },
    { id: 2, agent: "Mumbai Tours Co", email: "contact@mumbai.com", phone: "+91 98765 12345", reason: "Feature demo request", preferredTime: "Apr 27, 2026, 4:00 PM", status: "Scheduled" },
    { id: 3, agent: "Delhi Explorers", email: "delhi@example.com", phone: "+91 98765 67890", reason: "Technical issue discussion", preferredTime: "Apr 26, 2026, 11:00 AM", status: "Completed" },
    { id: 4, agent: "Kerala Holidays", email: "info@kerala.com", phone: "+91 98765 11111", reason: "Plan upgrade consultation", preferredTime: "Apr 28, 2026, 10:00 AM", status: "Pending" },
  ];

  return (
    <div className="p-6 max-w-[1440px] mx-auto">
      <h1 className="text-[#1e293b] mb-6" style={{ fontSize: '24px', fontWeight: 600 }}>Support</h1>

      {/* Main Tabs */}
      <div className="bg-white border border-[#e2e8f0] rounded-lg mb-4">
        <div className="border-b border-[#e2e8f0] px-4">
          <div className="flex gap-1">
            <button
              onClick={() => {
                setActiveTab("tickets");
                setSelectedTicket(null);
              }}
              className={`px-4 py-3 border-b-2 transition-colors ${
                activeTab === "tickets"
                  ? "border-[#2563eb] text-[#2563eb]"
                  : "border-transparent text-[#64748b] hover:text-[#1e293b]"
              }`}
              style={{ fontSize: '14px', fontWeight: 500 }}
            >
              Support Tickets
            </button>
            <button
              onClick={() => {
                setActiveTab("calls");
                setSelectedTicket(null);
              }}
              className={`px-4 py-3 border-b-2 transition-colors ${
                activeTab === "calls"
                  ? "border-[#2563eb] text-[#2563eb]"
                  : "border-transparent text-[#64748b] hover:text-[#1e293b]"
              }`}
              style={{ fontSize: '14px', fontWeight: 500 }}
            >
              Requested Calls
            </button>
          </div>
        </div>
      </div>

      {activeTab === "calls" ? (
        <div className="bg-white border border-[#e2e8f0] rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-[#f0f4fa] border-b border-[#e2e8f0]">
              <tr>
                <th className="text-left px-4 py-3 text-[#64748b]" style={{ fontSize: '12px', fontWeight: 600 }}>AGENT NAME</th>
                <th className="text-left px-4 py-3 text-[#64748b]" style={{ fontSize: '12px', fontWeight: 600 }}>PHONE</th>
                <th className="text-left px-4 py-3 text-[#64748b]" style={{ fontSize: '12px', fontWeight: 600 }}>REASON</th>
                <th className="text-left px-4 py-3 text-[#64748b]" style={{ fontSize: '12px', fontWeight: 600 }}>PREFERRED TIME</th>
                <th className="text-left px-4 py-3 text-[#64748b]" style={{ fontSize: '12px', fontWeight: 600 }}>STATUS</th>
                <th className="text-left px-4 py-3 text-[#64748b]" style={{ fontSize: '12px', fontWeight: 600 }}>ACTION</th>
              </tr>
            </thead>
            <tbody>
              {callRequests.map((request, idx) => (
                <tr key={request.id} className={idx % 2 === 1 ? 'bg-[#f0f4fa]' : ''}>
                  <td className="px-4 py-3">
                    <div className="text-[#1e293b]" style={{ fontSize: '14px', fontWeight: 500 }}>{request.agent}</div>
                    <div className="text-[#64748b]" style={{ fontSize: '12px' }}>{request.email}</div>
                  </td>
                  <td className="px-4 py-3 text-[#64748b]" style={{ fontSize: '13px' }}>{request.phone}</td>
                  <td className="px-4 py-3 text-[#64748b]" style={{ fontSize: '13px' }}>{request.reason}</td>
                  <td className="px-4 py-3 text-[#64748b]" style={{ fontSize: '13px' }}>{request.preferredTime}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-block px-2.5 py-1 rounded-full ${
                      request.status === 'Pending' ? 'bg-[#fef3c7] text-[#92400e]' :
                      request.status === 'Scheduled' ? 'bg-[#dbeafe] text-[#1e40af]' :
                      'bg-[#d1fae5] text-[#065f46]'
                    }`} style={{ fontSize: '12px', fontWeight: 500 }}>
                      {request.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      {request.status === 'Pending' && (
                        <button
                          onClick={() => alert(`Call scheduled with ${request.agent} at ${request.preferredTime}`)}
                          className="px-3 py-1.5 bg-[#2563eb] text-white rounded hover:bg-[#1d4ed8] transition-colors"
                          style={{ fontSize: '13px' }}
                        >
                          Schedule
                        </button>
                      )}
                      {request.status === 'Scheduled' && (
                        <button
                          onClick={() => alert(`Call marked as complete for ${request.agent}`)}
                          className="px-3 py-1.5 bg-[#16a34a] text-white rounded hover:bg-[#15803d] transition-colors"
                          style={{ fontSize: '13px' }}
                        >
                          Mark Complete
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : !selectedTicket ? (
        <>
          {/* Filters */}
          <div className="bg-white border border-[#e2e8f0] rounded-lg p-4 mb-4">
            <div className="flex gap-2">
              {["all", "open", "resolved"].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    activeFilter === filter
                      ? "bg-[#2563eb] text-white"
                      : "bg-[#f0f4fa] text-[#64748b] hover:bg-[#e2e8f0]"
                  }`}
                  style={{ fontSize: '14px', fontWeight: 500 }}
                >
                  {filter.charAt(0).toUpperCase() + filter.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Table */}
          <div className="bg-white border border-[#e2e8f0] rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-[#f0f4fa] border-b border-[#e2e8f0]">
                <tr>
                  <th className="text-left px-4 py-3 text-[#64748b]" style={{ fontSize: '12px', fontWeight: 600 }}>AGENT NAME</th>
                  <th className="text-left px-4 py-3 text-[#64748b]" style={{ fontSize: '12px', fontWeight: 600 }}>SUBJECT</th>
                  <th className="text-left px-4 py-3 text-[#64748b]" style={{ fontSize: '12px', fontWeight: 600 }}>STATUS</th>
                  <th className="text-left px-4 py-3 text-[#64748b]" style={{ fontSize: '12px', fontWeight: 600 }}>DATE</th>
                  <th className="text-left px-4 py-3 text-[#64748b]" style={{ fontSize: '12px', fontWeight: 600 }}>ACTION</th>
                </tr>
              </thead>
              <tbody>
                {filteredTickets.map((ticket, idx) => (
                  <tr key={ticket.id} className={idx % 2 === 1 ? 'bg-[#f0f4fa]' : ''}>
                    <td className="px-4 py-3 text-[#1e293b]" style={{ fontSize: '14px', fontWeight: 500 }}>{ticket.agent}</td>
                    <td className="px-4 py-3 text-[#64748b]" style={{ fontSize: '13px' }}>{ticket.subject}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-block px-2.5 py-1 rounded-full ${ticket.status === 'Open' ? 'bg-[#fef3c7] text-[#92400e]' : 'bg-[#d1fae5] text-[#065f46]'}`} style={{ fontSize: '12px', fontWeight: 500 }}>
                        {ticket.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-[#64748b]" style={{ fontSize: '13px' }}>{ticket.date}</td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => setSelectedTicket(ticket.id)}
                        className="px-3 py-1.5 bg-[#2563eb] text-white rounded hover:bg-[#1d4ed8] transition-colors"
                        style={{ fontSize: '13px' }}
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <div className="bg-white border border-[#e2e8f0] rounded-lg">
          {/* Header */}
          <div className="p-6 border-b border-[#e2e8f0]">
            <button
              onClick={() => setSelectedTicket(null)}
              className="text-[#2563eb] hover:text-[#1d4ed8] mb-4"
              style={{ fontSize: '14px' }}
            >
              ← Back to Tickets
            </button>
            <h2 className="text-[#1e293b] mb-2" style={{ fontSize: '20px', fontWeight: 600 }}>{selectedTicketData?.subject}</h2>
            <div className="flex items-center gap-4">
              <span className="text-[#64748b]" style={{ fontSize: '14px' }}>
                {selectedTicketData?.agent} ({selectedTicketData?.email})
              </span>
              <span className={`inline-block px-2.5 py-1 rounded-full ${selectedTicketData?.status === 'Open' ? 'bg-[#fef3c7] text-[#92400e]' : 'bg-[#d1fae5] text-[#065f46]'}`} style={{ fontSize: '12px', fontWeight: 500 }}>
                {selectedTicketData?.status}
              </span>
              <span className="text-[#64748b]" style={{ fontSize: '13px' }}>{selectedTicketData?.date}</span>
            </div>
          </div>

          {/* Message */}
          <div className="p-6 border-b border-[#e2e8f0]">
            <div className="bg-[#f0f4fa] rounded-lg p-4">
              <p className="text-[#1e293b]" style={{ fontSize: '14px', lineHeight: 1.6 }}>{selectedTicketData?.message}</p>
            </div>
          </div>

          {/* Reply Section */}
          <div className="p-6">
            <label className="block text-[#1e293b] mb-2" style={{ fontSize: '14px', fontWeight: 500 }}>
              Reply
            </label>
            <textarea
              value={replyMessage}
              onChange={(e) => setReplyMessage(e.target.value)}
              placeholder="Type your response here..."
              rows={5}
              className="w-full px-4 py-2.5 border border-[#e2e8f0] rounded-lg focus:outline-none focus:border-[#2563eb] resize-none mb-4"
              style={{ fontSize: '14px' }}
            />
            <div className="flex gap-3">
              <button
                onClick={() => {
                  alert(`Reply sent to ${selectedTicketData?.agent}`);
                  setReplyMessage("");
                }}
                className="px-6 py-2.5 bg-[#2563eb] text-white rounded-lg hover:bg-[#1d4ed8] transition-colors"
                style={{ fontSize: '14px', fontWeight: 500 }}
              >
                Send Reply
              </button>
              {selectedTicketData?.status === 'Open' && (
                <button
                  onClick={() => {
                    alert(`Ticket marked as resolved for ${selectedTicketData?.agent}`);
                    setSelectedTicket(null);
                  }}
                  className="px-6 py-2.5 border-2 border-[#64748b] text-[#64748b] rounded-lg hover:bg-[#f0f4fa] transition-colors"
                  style={{ fontSize: '14px', fontWeight: 500 }}
                >
                  Mark as Resolved
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
