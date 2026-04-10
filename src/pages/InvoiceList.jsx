import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function InvoiceList() {

  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  // 🔐 TOKEN CHECK (extra safety)
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/");
    } else {
      fetchInvoices();
    }
  }, []);

  // 🔥 LOGOUT
  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  // 💰 CURRENCY SYMBOL
  const getSymbol = (currency) => {
    switch (currency) {
      case "USD": return "$";
      case "AED": return "AED";
      default: return "₹";
    }
  };

  // 📡 FETCH
  const fetchInvoices = async () => {
    try {
      const res = await API.get("/invoices");
      setList(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load invoices ❌");
    } finally {
      setLoading(false);
    }
  };

  // 🔄 LOADING
  if (loading) {
    return <p className="container">Loading invoices...</p>;
  }

  return (
    <div className="container">

      {/* 🔥 HEADER */}
      <div className="header">
        <h2>Invoice List</h2>

        <div style={{ display: "flex", gap: "10px" }}>
          <button
            className="primary-btn"
            onClick={() => navigate("/create")}
          >
            + Add Invoice
          </button>

          <button
            className="secondary-btn"
            onClick={logout}
          >
            Logout
          </button>
        </div>
      </div>

      {/* 🔥 CARD */}
      <div className="card">

        <table className="table">
          <thead>
            <tr>
              <th>Invoice No</th>
              <th>Customer</th>
              <th>Currency</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {list.length > 0 ? (
              list.map((inv) => (
                <tr
                  key={inv.id}
                  onClick={() => navigate(`/invoice/${inv.id}`)}
                >
                  <td>{inv.invoice_no}</td>

                  <td>{inv.customer_name || "-"}</td>

                  <td>{inv.currency}</td>

                  <td>
                    {getSymbol(inv.currency)} {inv.total_amount}
                  </td>

                  <td>
                    <span
                      style={{
                        padding: "4px 10px",
                        borderRadius: "8px",
                        background:
                          inv.status === "paid"
                            ? "#dcfce7"
                            : "#fef3c7",
                        color:
                          inv.status === "paid"
                            ? "#166534"
                            : "#92400e",
                        fontSize: "12px",
                        fontWeight: "500"
                      }}
                    >
                      {inv.status || "draft"}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" style={{ textAlign: "center", padding: "20px" }}>
                  🚫 No invoices found
                </td>
              </tr>
            )}
          </tbody>
        </table>

      </div>

    </div>
  );
}