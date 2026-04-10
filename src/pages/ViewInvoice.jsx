import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import generatePDF from "../utils/generatePDF";

export default function ViewInvoice() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchInvoice();
  }, []);

  const fetchInvoice = async () => {
    try {
      const res = await API.get(`/invoices/${id}`);
      setData(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load invoice ❌");
    } finally {
      setLoading(false);
    }
  };

  const getSymbol = (currency) => {
    switch (currency) {
      case "USD": return "$";
      case "AED": return "AED";
      default: return "₹";
    }
  };

  // 🔥 BACK FUNCTION (SAFE)
  const handleBack = () => {
    navigate("/invoices", { replace: true });
  };

  if (loading) return <p className="container">Loading...</p>;

  if (!data || !data.invoice) {
    return <p className="container">Invoice not found ❌</p>;
  }

  const { invoice, items } = data;

  return (
    <div className="container">

      <div className="card">

        {/* 🔥 HEADER */}
        <div className="header">
          <h2>Invoice #{invoice.invoice_no}</h2>
          <span>{invoice.currency}</span>
        </div>

        {/* 🔥 DETAILS */}
        <div style={{ marginBottom: "20px" }}>
          <p><strong>Total:</strong> {getSymbol(invoice.currency)} {invoice.total_amount}</p>
          <p><strong>Status:</strong> {invoice.status || "Draft"}</p>
        </div>

        {/* 🔥 TABLE */}
        <table className="table">
          <thead>
            <tr>
              <th>Item</th>
              <th>HSN</th>
              <th>Unit</th>
              <th>Qty</th>
              <th>Rate</th>
              <th>Total</th>
            </tr>
          </thead>

          <tbody>
            {items && items.length > 0 ? (
              items.map((item, i) => (
                <tr key={i}>
                  <td>{item.item_name}</td>
                  <td>{item.hsn_code}</td>
                  <td>{item.unit}</td>
                  <td>{item.quantity}</td>
                  <td>{getSymbol(invoice.currency)} {item.unit_price}</td>
                  <td>{getSymbol(invoice.currency)} {item.total}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" style={{ textAlign: "center" }}>
                  No items found
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* 🔥 TOTAL */}
        <h2 className="total">
          Grand Total: {getSymbol(invoice.currency)} {invoice.total_amount}
        </h2>

        {/* 🔥 ACTIONS */}
        <div style={{ marginTop: "20px" }}>

          <button
            className="pdf-btn"
            onClick={() => generatePDF(invoice, items)}
          >
            Download PDF
          </button>

          <button
            className="secondary-btn"
            style={{ marginLeft: "10px" }}
            onClick={handleBack}
          >
            Back
          </button>

        </div>

      </div>

    </div>
  );
}