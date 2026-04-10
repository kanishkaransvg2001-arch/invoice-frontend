import { useNavigate } from "react-router-dom";
import { useState } from "react";
import InvoiceForm from "../components/InvoiceForm";
import API from "../services/api";

export default function CreateInvoice() {

  const navigate = useNavigate();
  const [currency, setCurrency] = useState("INR");

  const handleSubmit = async (items, total) => {
    try {
      const res = await API.post("/invoices/create", {
        customer_id: 1,
        invoice_date: new Date(),
        due_date: new Date(),
        currency,
        items
      });

      navigate(`/invoice/${res.data.invoice_id}`);

    } catch (err) {
      console.error(err);
      alert("Invoice creation failed ❌");
    }
  };

  return (
    <div className="container">

      <div className="header">
        <h2>Create Invoice</h2>

        <button
          className="secondary-btn"
          onClick={() => navigate("/invoices")}
        >
          ← Back
        </button>
      </div>

      <div style={{ display: "flex", justifyContent: "center" }}>
        <div className="card" style={{ maxWidth: "700px", width: "100%" }}>

          <label>Currency</label>
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
          >
            <option value="INR">INR</option>
            <option value="USD">USD</option>
            <option value="AED">AED</option>
          </select>

          {/* 🔥 IMPORTANT CONNECTION */}
          <InvoiceForm
            currency={currency}
            onSubmit={handleSubmit}
          />

        </div>
      </div>

    </div>
  );
}