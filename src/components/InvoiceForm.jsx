import { useState } from "react";

export default function InvoiceForm({ currency, onSubmit }) {

  const [items, setItems] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const [newItem, setNewItem] = useState({
    item_name: "",
    hsn_code: "",
    unit: "Nos",
    quantity: 1,
    unit_price: 0
  });

  const handleNewItemChange = (field, value) => {
    setNewItem({ ...newItem, [field]: value });
  };

  const saveNewItem = () => {
    setItems([...items, newItem]);
    setShowModal(false);

    setNewItem({
      item_name: "",
      hsn_code: "",
      unit: "Nos",
      quantity: 1,
      unit_price: 0
    });
  };

  const removeItem = (i) => {
    setItems(items.filter((_, index) => index !== i));
  };

  const total = items.reduce(
    (sum, item) => sum + item.quantity * item.unit_price,
    0
  );

  // 🔥 SAFE SUBMIT
  const handleSave = () => {
    if (!onSubmit) {
      alert("Submit function missing ❌");
      console.error("onSubmit undefined");
      return;
    }

    onSubmit(items, total);
  };

  return (
    <div>

      <table className="table">
        <thead>
          <tr>
            <th>Item</th>
            <th>HSN</th>
            <th>Unit</th>
            <th>Qty</th>
            <th>Rate</th>
            <th>Total</th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          {items.map((item, i) => (
            <tr key={i}>
              <td>{item.item_name}</td>
              <td>{item.hsn_code}</td>
              <td>{item.unit}</td>
              <td>{item.quantity}</td>
              <td>{item.unit_price}</td>
              <td>{item.quantity * item.unit_price}</td>
              <td>
                <button onClick={() => removeItem(i)}>X</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button className="add-btn" onClick={() => setShowModal(true)}>
        + Add Item
      </button>

      <h3>Total: {total}</h3>

      <button className="primary-btn" onClick={handleSave}>
        Save Invoice
      </button>

      {/* 🔥 MODAL */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">

            <h3>Add Item</h3>

            <input
              placeholder="Item"
              onChange={(e) =>
                handleNewItemChange("item_name", e.target.value)
              }
            />

            <input
              placeholder="HSN"
              onChange={(e) =>
                handleNewItemChange("hsn_code", e.target.value)
              }
            />

            <select
              onChange={(e) =>
                handleNewItemChange("unit", e.target.value)
              }
            >
              <option>Nos</option>
              <option>Kg</option>
            </select>

            <input
              type="number"
              placeholder="Qty"
              onChange={(e) =>
                handleNewItemChange("quantity", Number(e.target.value))
              }
            />

            <input
              type="number"
              placeholder="Rate"
              onChange={(e) =>
                handleNewItemChange("unit_price", Number(e.target.value))
              }
            />

            <div style={{ display: "flex", gap: "10px" }}>
              <button className="primary-btn" onClick={saveNewItem}>
                Add
              </button>

              <button
                className="secondary-btn"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}