import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const formatDate = (date) => {
  return new Date(date).toLocaleDateString("en-GB");
};

const formatAmount = (amount, currency = "USD") => {
  return `${currency} ${Number(amount).toFixed(2)}`;
};

export default function generatePDF(invoice, items) {
  const doc = new jsPDF();

  // ================= HEADER =================
  doc.setFontSize(22);
  doc.setTextColor(88, 28, 135);
  doc.setFont("helvetica", "bold");
  doc.text("Invoice", 14, 20);

  doc.setFontSize(10);
  doc.setTextColor(0, 0, 0); // 🔥 FIX
  doc.setFont("helvetica", "normal");

  doc.text(`Invoice No: ${invoice.invoice_no}`, 14, 32);
  doc.text(`Invoice Date: ${formatDate(invoice.invoice_date)}`, 14, 40);
  doc.text(`Due Date: ${formatDate(invoice.due_date)}`, 14, 48);

  // ================= BILLED SECTION =================
  const boxY = 55;
  const boxHeight = 50;
  const boxWidth = 88;

  doc.setFillColor(237, 233, 254);

  // ---------- BILLED BY ----------
  doc.roundedRect(14, boxY, boxWidth, boxHeight, 4, 4, "F");

  doc.setFontSize(11);
  doc.setTextColor(88, 28, 135);
  doc.setFont("helvetica", "bold");
  doc.text("Billed By", 18, boxY + 8);

  // 🔥 TEXT RESET
  doc.setFontSize(9);
  doc.setTextColor(40, 40, 40);
  doc.setFont("helvetica", "normal");

  const billedBy = [
    "Shridhar P",
    "3/5 Logambal Street Spur Tank Road",
    "Chetpet Chennai",
    "Tamil Nadu, India",
    "Chennai",
    "Tamil Nadu, India - 600031",
    "Phone: +91 98403 60102"
  ];

  doc.text(billedBy, 18, boxY + 16, {
    lineHeightFactor: 1.5
  });

  // ---------- BILLED TO ----------
      doc.setFillColor(237, 233, 254);
      doc.roundedRect(108, boxY, boxWidth, boxHeight, 4, 4, "F");

  doc.setFontSize(11);
  doc.setTextColor(88, 28, 135);
  doc.setFont("helvetica", "bold");
  doc.text("Billed To", 112, boxY + 8);

  // 🔥 IMPORTANT FIX (same color as billed by)
  doc.setFontSize(9);
  doc.setTextColor(40, 40, 40); // ✅ FIXED COLOR
  doc.setFont("helvetica", "normal");

  const billedTo = [
    "Pharmatech FZCO",
    "4WB 550, DAFZA, P.O. Box No: 371670",
    "Dubai Airport Free Zone, Al Twar",
    "Dubai",
    "United Arab Emirates (UAE)"
  ];

  doc.text(billedTo, 112, boxY + 16, {
    lineHeightFactor: 1.5
  });

  // 🌍 Country
  doc.setFontSize(10);
  doc.setTextColor(40, 40, 40);
  doc.text(
    "Country of Supply: United Arab Emirates (UAE)",
    14,
    boxY + boxHeight + 8
  );

  // ================= TABLE =================
  const tableData = items.map((item, i) => [
    i + 1,
    item.item_name,
    item.quantity,
    item.unit_price,
    item.quantity * item.unit_price,
    item.total
  ]);

  autoTable(doc, {
    startY: boxY + boxHeight + 12,
    head: [["#", "Item", "Qty", "Rate", "Amount", "Total"]],
    body: tableData,
    headStyles: {
      fillColor: [88, 28, 135]
    },
    styles: {
      fontSize: 9
    }
  });

  const finalY = doc.lastAutoTable.finalY + 10;

  // ================= BANK DETAILS =================
  doc.setFillColor(237, 233, 254);
  doc.roundedRect(14, finalY, 88, 40, 4, 4, "F");

  doc.setFontSize(10);
  doc.setTextColor(88, 28, 135);
  doc.setFont("helvetica", "bold");
  doc.text("Bank Details", 18, finalY + 8);

  doc.setFontSize(9);
  doc.setTextColor(40, 40, 40);
  doc.setFont("helvetica", "normal");

  const bank = [
    "Account Name: SHRIDHAR P",
    "Account Number: 50100107867918",
    "IFSC: HDFC0001867",
    "Account Type: Current",
    "Bank: HDFC"
  ];

  doc.text(bank, 18, finalY + 16, {
    lineHeightFactor: 1.5
  });

  // ================= TOTAL =================
  const totalX = 120;
  const total = invoice.total_amount;

  doc.setFontSize(10);
  doc.setTextColor(0, 0, 0);

  doc.text("Amount", totalX, finalY + 10);
  doc.text(formatAmount(total, invoice.currency), 195, finalY + 10, { align: "right" });

  doc.text("IGST", totalX, finalY + 18);
  doc.text("0.00", 195, finalY + 18, { align: "right" });

  doc.line(totalX, finalY + 22, 195, finalY + 22);

  doc.setFontSize(13);
  doc.setFont("helvetica", "bold");

  doc.text(`Total (${invoice.currency})`, totalX, finalY + 32);
  doc.text(formatAmount(total, invoice.currency), 195, finalY + 32, { align: "right" });

  // ================= SAVE =================
  doc.save(`Invoice-${invoice.invoice_no}.pdf`);
}