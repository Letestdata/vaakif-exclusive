import jsPDF from 'jspdf';
import 'jspdf-autotable';

export function generateInvoicePDF(order) {
  const doc = new jsPDF();
  const items = typeof order.items === 'string' ? JSON.parse(order.items) : order.items;
  const gold = [212, 175, 55];
  const black = [0, 0, 0];

  // Header background
  doc.setFillColor(...black);
  doc.rect(0, 0, 210, 45, 'F');

  // Brand
  doc.setTextColor(...gold);
  doc.setFontSize(24);
  doc.setFont('helvetica', 'bold');
  doc.text('VAAKIF', 20, 22);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.text('Enterprise — Premium Artificial Jewellery', 20, 30);
  doc.text('Supur, Idar, Gujarat | +919898937895', 20, 36);

  // Invoice title
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('INVOICE', 160, 20);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.text(`#${order.order_id}`, 160, 28);
  doc.text(new Date(order.created_at).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'long', year: 'numeric'
  }), 160, 34);

  // Customer details
  doc.setTextColor(...black);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text('BILL TO:', 20, 58);
  doc.setFont('helvetica', 'normal');
  doc.text(order.customer_name || 'Customer', 20, 65);
  doc.text(order.customer_address || '', 20, 71);
  doc.text(order.customer_phone || '', 20, 77);

  // Gold line
  doc.setDrawColor(...gold);
  doc.setLineWidth(0.8);
  doc.line(20, 85, 190, 85);

  // Items table
  const tableData = items.map((item, i) => [
    i + 1,
    item.name,
    item.qty,
    `Rs.${item.price}`,
    `Rs.${item.price * item.qty}`
  ]);

  doc.autoTable({
    startY: 90,
    head: [['#', 'Product', 'Qty', 'Price', 'Total']],
    body: tableData,
    theme: 'grid',
    headStyles: {
      fillColor: black,
      textColor: gold,
      fontSize: 9,
      fontStyle: 'bold'
    },
    bodyStyles: { fontSize: 9 },
    alternateRowStyles: { fillColor: [250, 249, 246] },
    columnStyles: {
      0: { cellWidth: 12 },
      1: { cellWidth: 80 },
      4: { halign: 'right' }
    },
    margin: { left: 20, right: 20 }
  });

  // Total
  const finalY = doc.lastAutoTable.finalY + 10;
  doc.setDrawColor(...gold);
  doc.setLineWidth(0.5);
  doc.line(120, finalY, 190, finalY);
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('GRAND TOTAL:', 120, finalY + 8);
  doc.setTextColor(...gold);
  doc.text(`Rs.${order.total}`, 190, finalY + 8, { align: 'right' });

  // Status
  doc.setTextColor(100, 100, 100);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.text(`Payment: COD / Online  |  Status: ${order.status || 'Pending'}`, 20, finalY + 20);

  // Footer
  const footerY = 275;
  doc.setDrawColor(...gold);
  doc.setLineWidth(0.3);
  doc.line(20, footerY, 190, footerY);
  doc.setFontSize(8);
  doc.setTextColor(120, 120, 120);
  doc.text('Thank you for shopping with Vaakif Enterprise!', 105, footerY + 6, { align: 'center' });
  doc.text('+919898937895 | vakif@gmail.com | Supur, Idar, Gujarat', 105, footerY + 11, { align: 'center' });

  doc.save(`Invoice_${order.order_id}.pdf`);
}