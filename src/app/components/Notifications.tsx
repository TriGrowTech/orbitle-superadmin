import { useState } from "react";

export function Notifications() {
  const [activeTab, setActiveTab] = useState("compose");
  const [notificationType, setNotificationType] = useState("email");
  const [recipients, setRecipients] = useState("all");
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");

  const history = [
    { type: "Email", title: "Trial Expiring Soon", recipients: "All Trial Agents", sentBy: "Admin User", date: "Apr 25, 2026, 10:30 AM" },
    { type: "SMS", title: "Payment Confirmation", recipients: "Mumbai Tours Co", sentBy: "Admin User", date: "Apr 26, 2026, 2:15 PM" },
    { type: "Email", title: "New Feature Announcement", recipients: "All Agents", sentBy: "Admin User", date: "Apr 24, 2026, 9:00 AM" },
    { type: "In-App", title: "System Maintenance Notice", recipients: "All Agents", sentBy: "System", date: "Apr 23, 2026, 6:00 PM" },
  ];

  const getTypeColor = (type: string) => {
    if (type === "Email") return "bg-[#dbeafe] text-[#1e40af]";
    if (type === "SMS") return "bg-[#fef3c7] text-[#92400e]";
    return "bg-[#e0e7ff] text-[#3730a3]";
  };

  return (
    <div className="p-6 max-w-[1440px] mx-auto">
      <h1 className="text-[#1e293b] mb-6" style={{ fontSize: '24px', fontWeight: 600 }}>Notifications</h1>

      {/* Tabs */}
      <div className="bg-white border border-[#e2e8f0] rounded-lg">
        <div className="border-b border-[#e2e8f0] px-4">
          <div className="flex gap-1">
            <button
              onClick={() => setActiveTab("compose")}
              className={`px-4 py-3 border-b-2 transition-colors ${
                activeTab === "compose"
                  ? "border-[#2563eb] text-[#2563eb]"
                  : "border-transparent text-[#64748b] hover:text-[#1e293b]"
              }`}
              style={{ fontSize: '14px', fontWeight: 500 }}
            >
              Compose
            </button>
            <button
              onClick={() => setActiveTab("history")}
              className={`px-4 py-3 border-b-2 transition-colors ${
                activeTab === "history"
                  ? "border-[#2563eb] text-[#2563eb]"
                  : "border-transparent text-[#64748b] hover:text-[#1e293b]"
              }`}
              style={{ fontSize: '14px', fontWeight: 500 }}
            >
              History
            </button>
          </div>
        </div>

        {activeTab === "compose" ? (
          <div className="p-6">
            <div className="max-w-2xl space-y-4">
              <div>
                <label className="block text-[#1e293b] mb-2" style={{ fontSize: '14px', fontWeight: 500 }}>
                  Notification Type
                </label>
                <select
                  value={notificationType}
                  onChange={(e) => setNotificationType(e.target.value)}
                  className="w-full px-4 py-2.5 border border-[#e2e8f0] rounded-lg focus:outline-none focus:border-[#2563eb]"
                  style={{ fontSize: '14px' }}
                >
                  <option value="email">Email</option>
                  <option value="sms">SMS</option>
                  <option value="inapp">In-App Notification</option>
                </select>
              </div>

              <div>
                <label className="block text-[#1e293b] mb-2" style={{ fontSize: '14px', fontWeight: 500 }}>
                  Recipients
                </label>
                <div className="space-y-2">
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="recipients"
                      value="all"
                      checked={recipients === "all"}
                      onChange={(e) => setRecipients(e.target.value)}
                      className="w-4 h-4"
                    />
                    <span className="text-[#1e293b]" style={{ fontSize: '14px' }}>All Agents</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="recipients"
                      value="specific"
                      checked={recipients === "specific"}
                      onChange={(e) => setRecipients(e.target.value)}
                      className="w-4 h-4"
                    />
                    <span className="text-[#1e293b]" style={{ fontSize: '14px' }}>Specific Agent</span>
                  </label>
                </div>
                {recipients === "specific" && (
                  <input
                    type="text"
                    placeholder="Enter agent email or subdomain..."
                    className="w-full px-4 py-2.5 border border-[#e2e8f0] rounded-lg focus:outline-none focus:border-[#2563eb] mt-2"
                    style={{ fontSize: '14px' }}
                  />
                )}
              </div>

              <div>
                <label className="block text-[#1e293b] mb-2" style={{ fontSize: '14px', fontWeight: 500 }}>
                  Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter notification title..."
                  className="w-full px-4 py-2.5 border border-[#e2e8f0] rounded-lg focus:outline-none focus:border-[#2563eb]"
                  style={{ fontSize: '14px' }}
                />
              </div>

              <div>
                <label className="block text-[#1e293b] mb-2" style={{ fontSize: '14px', fontWeight: 500 }}>
                  Message
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Enter notification message..."
                  rows={6}
                  className="w-full px-4 py-2.5 border border-[#e2e8f0] rounded-lg focus:outline-none focus:border-[#2563eb] resize-none"
                  style={{ fontSize: '14px' }}
                />
              </div>

              <button
                onClick={() => {
                  alert(`Notification sent!\nType: ${notificationType}\nTo: ${recipients === 'all' ? 'All Agents' : 'Specific Agent'}\nTitle: ${title}`);
                  setTitle("");
                  setMessage("");
                }}
                className="px-6 py-2.5 bg-[#2563eb] text-white rounded-lg hover:bg-[#1d4ed8] transition-colors"
                style={{ fontSize: '14px', fontWeight: 500 }}
              >
                Send Notification
              </button>
            </div>
          </div>
        ) : (
          <div className="p-6">
            <table className="w-full">
              <thead className="bg-[#f0f4fa] border-b border-[#e2e8f0]">
                <tr>
                  <th className="text-left px-4 py-3 text-[#64748b]" style={{ fontSize: '12px', fontWeight: 600 }}>TYPE</th>
                  <th className="text-left px-4 py-3 text-[#64748b]" style={{ fontSize: '12px', fontWeight: 600 }}>TITLE</th>
                  <th className="text-left px-4 py-3 text-[#64748b]" style={{ fontSize: '12px', fontWeight: 600 }}>RECIPIENTS</th>
                  <th className="text-left px-4 py-3 text-[#64748b]" style={{ fontSize: '12px', fontWeight: 600 }}>SENT BY</th>
                  <th className="text-left px-4 py-3 text-[#64748b]" style={{ fontSize: '12px', fontWeight: 600 }}>DATE</th>
                </tr>
              </thead>
              <tbody>
                {history.map((item, idx) => (
                  <tr key={idx} className={idx % 2 === 1 ? 'bg-[#f0f4fa]' : ''}>
                    <td className="px-4 py-3">
                      <span className={`inline-block px-2.5 py-1 rounded-full ${getTypeColor(item.type)}`} style={{ fontSize: '12px', fontWeight: 500 }}>
                        {item.type}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-[#1e293b]" style={{ fontSize: '14px', fontWeight: 500 }}>{item.title}</td>
                    <td className="px-4 py-3 text-[#64748b]" style={{ fontSize: '13px' }}>{item.recipients}</td>
                    <td className="px-4 py-3 text-[#64748b]" style={{ fontSize: '13px' }}>{item.sentBy}</td>
                    <td className="px-4 py-3 text-[#64748b]" style={{ fontSize: '13px' }}>{item.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
