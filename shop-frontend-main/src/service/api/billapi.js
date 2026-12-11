import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import RNHTMLtoPDF, { generatePDF } from "react-native-html-to-pdf";
import { Base_url } from "../config";

export const createBill = async (billData) => {
  try {
    const rawToken = await AsyncStorage.getItem("token");
    if (!rawToken) {
      throw new Error("Token not found");
    }
    const cleanToken = rawToken.replace(/^Bearer\s+/i, '').trim();
    const response = await axios.post(
      `${Base_url}/bill/create`,
      billData,
      {
        headers: {
          Authorization: `Bearer ${cleanToken}`,
          "Content-Type": "application/json",
        },
      }
    );
    return response.data;
  } catch (error) {
    console.log("CREATE BILL ERROR:", error.response?.data || error.message);
    throw error;
  }
};

export const getUserBills = async () => {
  try {
    const rawToken = await AsyncStorage.getItem("token");
    if (!rawToken) {
      return [];
    }
    const cleanToken = rawToken.replace(/^Bearer\s+/i, '').trim();
    const response = await axios.post(
      `${Base_url}/bill/user/show`,
      {},
      {
        headers: {
          Authorization: `Bearer ${cleanToken}`,
        },
      }
    );
    return response.data?.data || response.data || [];
  } catch (error) {
    console.log("FETCH BILLS ERROR:", error.response?.data || error.message);
    return [];
  }
};

export const getSavedPdfPath = async (billId) => {
  try {
    if (!billId) return null;
    return await AsyncStorage.getItem(`filepath_${billId}`);
  } catch (e) {
    return null;
  }
};

export const generatebillpdf = async (item) => {
  if (!item) {
    throw new Error("Bill item is required");
  }

  const billDate = item.Date ? new Date(item.Date).toLocaleDateString() : new Date().toLocaleDateString();

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Bill Invoice</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      padding: 24px;
      color: #222;
      background: #fff;
    }
    .header {
      text-align: center;
      border-bottom: 2px solid #ef4b48;
      padding-bottom: 12px;
      margin-bottom: 20px;
    }
    .header h1 {
      margin: 0;
      color: #ef4b48;
      font-size: 26px;
    }
    .header p {
      margin: 4px 0 0;
      color: #666;
      font-size: 13px;
    }
    .info-section {
      width: 100%;
      margin-bottom: 20px;
      font-size: 14px;
    }
    .info-section td {
      padding: 5px 0;
    }
    .table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 20px;
      font-size: 14px;
    }
    .table th, .table td {
      border: 1px solid #ddd;
      padding: 10px;
      text-align: left;
    }
    .table th {
      background-color: #f7f7f7;
    }
    .summary-table {
      width: 50%;
      margin-left: auto;
      border-collapse: collapse;
      font-size: 14px;
      margin-bottom: 20px;
    }
    .summary-table td {
      padding: 6px 8px;
    }
    .total-row {
      font-weight: bold;
      border-top: 1px solid #ddd;
    }
    .footer {
      text-align: center;
      margin-top: 30px;
      font-size: 12px;
      color: #888;
    }
  </style>
</head>
<body>
  <div class="header">
    <h1>INVOICE</h1>
    <p>Shop Management System</p>
  </div>
  <table class="info-section">
    <tr>
      <td><strong>Customer Name:</strong> ${item.CustomerName || ''}</td>
      <td style="text-align: right;"><strong>Date:</strong> ${billDate}</td>
    </tr>
    <tr>
      <td><strong>Payment Method:</strong> ${item.Method || 'Cash'}</td>
      <td style="text-align: right;"><strong>Status:</strong> ${item.Status || 'Pending'}</td>
    </tr>
  </table>
  <table class="table">
    <thead>
      <tr>
        <th>Product Name</th>
        <th>Quantity</th>
        <th>Sell Price</th>
        <th>Total Price</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>${item.ProductName || ''}</td>
        <td>${item.Quantity || 0}</td>
        <td>₹ ${item.SellPrice || 0}</td>
        <td>₹ ${item.TotalPrice || 0}</td>
      </tr>
    </tbody>
  </table>
  <table class="summary-table">
    <tr>
      <td>Total Price:</td>
      <td style="text-align: right;">₹ ${item.TotalPrice || 0}</td>
    </tr>
    <tr>
      <td>Paid Amount:</td>
      <td style="text-align: right;">₹ ${item.PaidAmount || 0}</td>
    </tr>
    <tr class="total-row">
      <td>Remaining Amount:</td>
      <td style="text-align: right;">₹ ${item.RemainingAmount || 0}</td>
    </tr>
  </table>
  <div class="footer">
    <p>Thank you for your business!</p>
  </div>
</body>
</html>
`;

  const options = {
    html: html,
    fileName: `Bill_${item._id || Date.now()}`,
    directory: "Documents",
  };

  let result;
  if (typeof RNHTMLtoPDF?.convert === "function") {
    result = await RNHTMLtoPDF.convert(options);
  } else if (typeof generatePDF === "function") {
    result = await generatePDF(options);
  } else if (RNHTMLtoPDF?.default?.convert) {
    result = await RNHTMLtoPDF.default.convert(options);
  } else {
    throw new Error("PDF generation package not supported");
  }

  const filePath = result?.filePath || result?.path;
  if (!filePath) {
    throw new Error("PDF file path not returned by library");
  }

  await AsyncStorage.setItem(`filepath_${item._id}`, filePath);
  console.log("PDF File Path:", filePath);
  return filePath;
};
