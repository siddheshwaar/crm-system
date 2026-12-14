
import { useState, useEffect } from "react";
import {
  LayoutDashboard, Users, UserPlus, BriefcaseBusiness,
  ChartNoAxesCombined, Settings, Bell, Search, DollarSign,
  Target, Plus, X, Trash2
} from "lucide-react";

function App() {
  const [page, setPage] = useState("Dashboard");
  const [customers, setCustomers] = useState(() =>
    JSON.parse(localStorage.getItem("crm_customers")) || [
      { id: 1, name: "Rahul Sharma", email: "rahul@gmail.com", company: "Tech Solutions" },
      { id: 2, name: "Priya Patel", email: "priya@gmail.com", company: "Digital World" },
      { id: 3, name: "Amit Verma", email: "amit@gmail.com", company: "Creative Studio" }
    ]
  );

  const [leads, setLeads] = useState(() =>
    JSON.parse(localStorage.getItem("crm_leads")) || []
  );

  const [showForm, setShowForm] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const [form, setForm] = useState({
    name: "", email: "", company: "", status: "New"
  });

  useEffect(() => {
    localStorage.setItem("crm_customers", JSON.stringify(customers));
  }, [customers]);

  useEffect(() => {
    localStorage.setItem("crm_leads", JSON.stringify(leads));
  }, [leads]);

  const menu = [
    [LayoutDashboard, "Dashboard"],
    [Users, "Customers"],
    [UserPlus, "Leads"],
    [BriefcaseBusiness, "Deals"],
    [ChartNoAxesCombined, "Reports"],
    [Settings, "Settings"]
  ];

  const activeData = page === "Customers" ? customers : leads;

  const addRecord = (e) => {
    e.preventDefault();
    const record = { ...form, id: Date.now() };

    if (page === "Customers") {
      setCustomers(prev => [...prev, record]);
    } else {
      setLeads(prev => [...prev, record]);
    }

    setForm({ name: "", email: "", company: "", status: "New" });
    setShowForm(false);
  };

  const deleteRecord = (id) => {
    if (page === "Customers") {
      setCustomers(prev => prev.filter(item => item.id !== id));
    } else {
      setLeads(prev => prev.filter(item => item.id !== id));
    }
  };

  const iconStyle = {
    display: "block",
    color: "#20243a",
    cursor: "pointer"
  };

  return (
    <div style={{
      display: "flex",
      minHeight: "100vh",
      background: "#f6f7fb",
      fontFamily: "Arial",
      color: "#20243a"
    }}>

      {/* SIDEBAR */}
      <aside style={{
        width: "240px",
        flexShrink: 0,
        background: "#fff",
        padding: "28px 20px",
        borderRight: "1px solid #eee"
      }}>
        <h2 style={{ color: "#7158e2" }}>NEXCRM.</h2>

        <p style={{ color: "#999", fontSize: "12px", marginTop: "40px" }}>
          MENU
        </p>

        {menu.map(([Icon, label]) => (
          <div
            key={label}
            onClick={() => setPage(label)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "13px",
              padding: "14px",
              marginTop: "8px",
              borderRadius: "10px",
              background: page === label ? "#eeeaff" : "transparent",
              color: page === label ? "#7158e2" : "#555",
              cursor: "pointer"
            }}
          >
            <Icon size={19} />
            {label}
          </div>
        ))}
      </aside>

      {/* MAIN */}
      <main style={{ flex: 1, padding: "32px", minWidth: 0 }}>

        {/* HEADER */}
        <header style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "35px"
        }}>
          <div>
            <h1 style={{ color: "#000" }}>{page}</h1>
            <p style={{ color: "#777", marginTop: "8px" }}>
              Manage your business in one place.
            </p>
          </div>

          {/* FIXED HEADER ALIGNMENT */}
          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "20px",
            height: "40px"
          }}>
            <Search size={24} style={iconStyle} />

            <div style={{
              position: "relative",
              display: "flex",
              alignItems: "center",
              height: "40px"
            }}>
              <Bell
                size={24}
                style={iconStyle}
                onClick={() => {
                  setShowNotifications(!showNotifications);
                  setShowProfile(false);
                }}
              />

              {showNotifications && (
                <div style={{
                  position: "absolute",
                  right: 0,
                  top: "45px",
                  width: "240px",
                  background: "#fff",
                  padding: "18px",
                  borderRadius: "12px",
                  boxShadow: "0 5px 20px #0002",
                  zIndex: 10
                }}>
                  <h3 style={{ color: "#000" }}>Notifications</h3>
                  <p style={{ color: "#666", marginTop: "12px" }}>
                    {customers.length} customers registered.
                  </p>
                  <p style={{ color: "#666", marginTop: "8px" }}>
                    {leads.length} leads registered.
                  </p>
                </div>
              )}
            </div>

            <div style={{
              position: "relative",
              display: "flex",
              alignItems: "center",
              height: "40px"
            }}>
              <button
                onClick={() => {
                  setShowProfile(!showProfile);
                  setShowNotifications(false);
                }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  height: "40px",
                  gap: "6px",
                  border: "none",
                  background: "transparent",
                  cursor: "pointer",
                  color: "#20243a",
                  fontSize: "16px",
                  padding: 0,
                  whiteSpace: "nowrap"
                }}
              >
                👤 Admin⌄
              </button>

              {showProfile && (
                <div style={{
                  position: "absolute",
                  right: 0,
                  top: "45px",
                  width: "200px",
                  background: "#fff",
                  padding: "18px",
                  borderRadius: "12px",
                  boxShadow: "0 5px 20px #0002",
                  zIndex: 10
                }}>
                  <h3 style={{ color: "#000" }}>Admin Profile</h3>
                  <p style={{ color: "#777", marginTop: "10px" }}>
                    NEXCRM Administrator
                  </p>
                  <button
                    onClick={() => {
                      setPage("Settings");
                      setShowProfile(false);
                    }}
                    style={{
                      marginTop: "15px",
                      padding: "10px",
                      width: "100%",
                      border: "none",
                      borderRadius: "8px",
                      background: "#eeeaff",
                      color: "#7158e2",
                      cursor: "pointer"
                    }}
                  >
                    Account Settings
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* DASHBOARD */}
        {page === "Dashboard" && (
          <>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
              gap: "20px"
            }}>
              {[
                [Users, "Total Customers", customers.length],
                [UserPlus, "Total Leads", leads.length],
                [DollarSign, "Total Revenue", "₹8,45,000"],
                [Target, "Conversion Rate", "24.8%"]
              ].map(([Icon, title, value]) => (
                <div key={title} style={{
                  background: "#fff",
                  padding: "24px",
                  borderRadius: "16px"
                }}>
                  <Icon color="#7158e2" size={25} />
                  <p style={{ color: "#777", marginTop: "15px" }}>{title}</p>
                  <h2 style={{ marginTop: "8px", color: "#000" }}>{value}</h2>
                </div>
              ))}
            </div>

            <section style={{
              background: "#fff",
              marginTop: "28px",
              padding: "25px",
              borderRadius: "16px"
            }}>
              <h2 style={{ color: "#000" }}>Welcome to NEXCRM</h2>
              <p style={{ color: "#777", marginTop: "12px" }}>
                Your business dashboard is ready.
              </p>
            </section>
          </>
        )}

        {/* CUSTOMERS AND LEADS */}
        {(page === "Customers" || page === "Leads") && (
          <section style={{
            background: "#fff",
            padding: "25px",
            borderRadius: "16px"
          }}>
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "25px"
            }}>
              <div>
                <h2 style={{ color: "#000" }}>
                  {page === "Customers" ? "All Customers" : "All Leads"}
                </h2>
                <p style={{ color: "#888", marginTop: "6px" }}>
                  {activeData.length} {page.toLowerCase()} registered
                </p>
              </div>

              <button
                onClick={() => setShowForm(true)}
                style={{
                  background: "#7158e2",
                  color: "#fff",
                  border: "none",
                  padding: "12px 18px",
                  borderRadius: "9px",
                  cursor: "pointer"
                }}
              >
                <Plus size={16} /> Add {page === "Customers" ? "Customer" : "Lead"}
              </button>
            </div>

            {activeData.length === 0 && (
              <p style={{ color: "#888", padding: "20px 0" }}>
                No records yet. Click Add to create your first record.
              </p>
            )}

            {activeData.map(item => (
              <div key={item.id} style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "18px 8px",
                borderTop: "1px solid #eee",
                gap: "15px"
              }}>
                <div>
                  <strong>{item.name}</strong>
                  <p style={{ color: "#888", marginTop: "6px" }}>
                    {item.email}
                  </p>
                </div>

                <span style={{ color: "#666" }}>{item.company}</span>

                {page === "Leads" && (
                  <select
                    value={item.status}
                    onChange={e => setLeads(prev =>
                      prev.map(lead =>
                        lead.id === item.id
                          ? { ...lead, status: e.target.value }
                          : lead
                      )
                    )}
                    style={{
                      padding: "8px",
                      borderRadius: "7px",
                      border: "1px solid #ddd",
                      color: "#333",
                      background: "#fff"
                    }}
                  >
                    <option>New</option>
                    <option>Contacted</option>
                    <option>Qualified</option>
                    <option>Converted</option>
                  </select>
                )}

                <button
                  onClick={() => deleteRecord(item.id)}
                  style={{
                    border: "none",
                    background: "transparent",
                    color: "#e05252",
                    cursor: "pointer"
                  }}
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </section>
        )}

        {/* DEALS */}
        {page === "Deals" && (
          <section style={{
            background: "#fff",
            padding: "25px",
            borderRadius: "16px"
          }}>
            <h2 style={{ color: "#000" }}>Sales Pipeline</h2>
            <p style={{ color: "#888", marginTop: "8px" }}>
              Track and manage your business deals.
            </p>

            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
              gap: "18px",
              marginTop: "25px"
            }}>
              {[
                ["Total Deals", "24", "#7158e2"],
                ["Won Deals", "12", "#16a36a"],
                ["Lost Deals", "4", "#e05252"]
              ].map(([title, value, color]) => (
                <div key={title} style={{
                  background: "#f8f7ff",
                  padding: "20px",
                  borderRadius: "12px"
                }}>
                  <p style={{ color: "#777" }}>{title}</p>
                  <h2 style={{ color, marginTop: "10px" }}>{value}</h2>
                </div>
              ))}
            </div>

            <h3 style={{ color: "#000", marginTop: "30px" }}>Recent Deals</h3>

            {[
              ["Website Development", "Rahul Sharma", "₹75,000", "Negotiation"],
              ["Mobile App Project", "Priya Patel", "₹1,20,000", "Won"],
              ["CRM Software", "Amit Verma", "₹50,000", "New"]
            ].map(([name, customer, amount, status]) => (
              <div key={name} style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "18px 5px",
                borderBottom: "1px solid #eee",
                gap: "10px"
              }}>
                <div>
                  <strong>{name}</strong>
                  <p style={{ color: "#888", marginTop: "5px" }}>{customer}</p>
                </div>
                <strong>{amount}</strong>
                <span style={{
                  background: "#eeeaff",
                  color: "#7158e2",
                  padding: "7px 12px",
                  borderRadius: "8px"
                }}>{status}</span>
              </div>
            ))}
          </section>
        )}

        {/* REPORTS */}
        {page === "Reports" && (
          <section style={{
            background: "#fff",
            padding: "25px",
            borderRadius: "16px"
          }}>
            <h2 style={{ color: "#000" }}>Business Reports</h2>
            <p style={{ color: "#888", marginTop: "8px" }}>
              Your business performance overview.
            </p>

            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
              gap: "18px",
              marginTop: "25px"
            }}>
              {[
                ["Monthly Revenue", "₹2,45,000"],
                ["Total Sales", "18"],
                ["New Customers", String(customers.length)]
              ].map(([title, value]) => (
                <div key={title} style={{
                  background: "#f8f7ff",
                  padding: "20px",
                  borderRadius: "12px"
                }}>
                  <p style={{ color: "#777" }}>{title}</p>
                  <h2 style={{ color: "#20243a", marginTop: "12px" }}>{value}</h2>
                </div>
              ))}
            </div>

            <h3 style={{ color: "#000", marginTop: "30px" }}>Lead Performance</h3>

            {[
              ["New Leads", "40%", "#7158e2"],
              ["Contacted", "65%", "#2798d5"],
              ["Qualified", "80%", "#16a36a"]
            ].map(([title, percent, color]) => (
              <div key={title} style={{ marginTop: "20px" }}>
                <div style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "8px"
                }}>
                  <strong>{title}</strong>
                  <span>{percent}</span>
                </div>
                <div style={{
                  background: "#eee",
                  height: "10px",
                  borderRadius: "10px"
                }}>
                  <div style={{
                    width: percent,
                    background: color,
                    height: "10px",
                    borderRadius: "10px"
                  }} />
                </div>
              </div>
            ))}

            <p style={{ color: "#999", fontSize: "12px", marginTop: "20px" }}>
              Demo report figures – connect real sales data later.
            </p>
          </section>
        )}

        {/* SETTINGS */}
        {page === "Settings" && (
          <section style={{
            background: "#fff",
            padding: "25px",
            borderRadius: "16px"
          }}>
            <h2 style={{ color: "#000" }}>Account Settings</h2>
            <p style={{ color: "#888", marginTop: "8px" }}>
              Manage your CRM preferences.
            </p>

            <div style={{ marginTop: "25px", maxWidth: "500px" }}>
              <h3 style={{ color: "#20243a", marginBottom: "18px" }}>
                Profile Information
              </h3>

              <label style={{ display: "block", marginBottom: "8px", color: "#555" }}>
                Admin Name
              </label>
              <input
                defaultValue="Admin"
                style={{
                  width: "100%",
                  padding: "13px",
                  marginBottom: "18px",
                  border: "1px solid #ddd",
                  borderRadius: "8px",
                  color: "#000",
                  background: "#fff"
                }}
              />

              <label style={{ display: "block", marginBottom: "8px", color: "#555" }}>
                Company Name
              </label>
              <input
                defaultValue="NEXCRM"
                style={{
                  width: "100%",
                  padding: "13px",
                  marginBottom: "18px",
                  border: "1px solid #ddd",
                  borderRadius: "8px",
                  color: "#000",
                  background: "#fff"
                }}
              />

              <h3 style={{ color: "#20243a", margin: "15px 0" }}>
                Preferences
              </h3>

              <label style={{ display: "flex", gap: "10px", marginBottom: "15px", color: "#444" }}>
                <input type="checkbox" defaultChecked />
                Email Notifications
              </label>

              <label style={{ display: "flex", gap: "10px", color: "#444" }}>
                <input type="checkbox" defaultChecked />
                Follow-up Reminders
              </label>

              <p style={{ color: "#999", fontSize: "12px", marginTop: "20px" }}>
                Profile editing and saving will be connected to the backend later.
              </p>
            </div>
          </section>
        )}

      </main>

      {/* ADD CUSTOMER / LEAD FORM */}
      {showForm && (
        <div style={{
          position: "fixed",
          inset: 0,
          background: "#0007",
          display: "grid",
          placeItems: "center",
          padding: "20px",
          zIndex: 20
        }}>
          <form
            onSubmit={addRecord}
            style={{
              background: "#fff",
              padding: "30px",
              borderRadius: "16px",
              width: "100%",
              maxWidth: "420px"
            }}
          >
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "25px"
            }}>
              <h2 style={{ color: "#000" }}>
                Add {page === "Customers" ? "Customer" : "Lead"}
              </h2>
              <X
                onClick={() => setShowForm(false)}
                style={{ cursor: "pointer" }}
              />
            </div>

            {["name", "email", "company"].map(field => (
              <input
                key={field}
                required
                type={field === "email" ? "email" : "text"}
                placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                value={form[field]}
                onChange={e => setForm({
                  ...form,
                  [field]: e.target.value
                })}
                style={{
                  width: "100%",
                  padding: "13px",
                  marginBottom: "15px",
                  border: "1px solid #ddd",
                  borderRadius: "8px",
                  color: "#222",
                  background: "#fff"
                }}
              />
            ))}

            {page === "Leads" && (
              <select
                value={form.status}
                onChange={e => setForm({ ...form, status: e.target.value })}
                style={{
                  width: "100%",
                  padding: "13px",
                  marginBottom: "15px",
                  border: "1px solid #ddd",
                  borderRadius: "8px",
                  color: "#222",
                  background: "#fff"
                }}
              >
                <option>New</option>
                <option>Contacted</option>
                <option>Qualified</option>
                <option>Converted</option>
              </select>
            )}

            <button type="submit" style={{
              width: "100%",
              padding: "13px",
              background: "#7158e2",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer"
            }}>
              Save {page === "Customers" ? "Customer" : "Lead"}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

export default App;
