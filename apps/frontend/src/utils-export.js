import * as XLSX from "xlsx";
import jsPDF from "jspdf";

export function exportOrdersToExcel(rows) {
  const ws = XLSX.utils.json_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Orders");
  XLSX.writeFile(wb, "orders.xlsx");
}

export function exportOrdersToPdf(rows) {
  const doc = new jsPDF();
  doc.text("Orders Report", 10, 10);
  rows.slice(0, 20).forEach((row, idx) => {
    doc.text(`${idx + 1}. ${row.id} - ${row.total}`, 10, 20 + idx * 8);
  });
  doc.save("orders.pdf");
}
