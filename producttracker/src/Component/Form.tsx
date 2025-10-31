import { useState } from "react";
import QRCode from "react-qr-code";
import "./Form.css";
import type { Product } from "../types/product"
import { addProduct } from "../services/api";

const ProductForm = () => {
  const [formData, setFormData] = useState<Product>({
    productName: "",
    manufacturedDate: "",
    expiryDate: "",
    uid: "",
    batch: "",
    toxicityClassification: "",
    customerCare: "",
    antidoteStatement: "",
    registrationNumber: "",
    marketedBy: "",
    manufacturerName: "",
    productLabelLeaflets: "",
  });

  const [qrData, setQrData] = useState("");
  const [loading, setLoading] = useState(false);

  //  Handle field changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

//  Handle form submission
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);
  try {
    // Call backend API
     await addProduct(formData);

    // Suppose backend returns UID or product ID in response
    const productLink = `http://localhost:5173/product/${formData.uid}`; 
    // When deployed, replace with your domain (e.g., https://www.abc.com/product/${formData.uid})

    setQrData(productLink);
    alert(" Product details submitted successfully!");
  } catch (error) {
    console.error("Error submitting product:", error);
    alert("Failed to submit product details. Please try again.");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="form-container">
      <div className="form-box">
        <h2>Product Information</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            {/* Row 1 */}
            <div className="input-group">
              <label>Product Name</label>
              <input
                type="text"
                name="productName"
                value={formData.productName}
                onChange={handleChange}
                placeholder="Enter Product Name"
                required
              />
            </div>

            <div className="input-group">
              <label>UID</label>
              <input
                type="text"
                name="uid"
                value={formData.uid}
                onChange={handleChange}
                placeholder="Unique ID"
                required
              />
            </div>

            {/* Row 2 */}
            <div className="input-group">
              <label>Batch Number</label>
              <input
                type="text"
                name="batch"
                value={formData.batch}
                onChange={handleChange}
                placeholder="Enter Batch No."
              />
            </div>

            <div className="input-group">
              <label>Date of Manufacture</label>
              <input
                type="date"
                name="manufacturedDate"
                value={formData.manufacturedDate}
                onChange={handleChange}
              />
            </div>

            {/* Row 3 */}
            <div className="input-group">
              <label>Expiry Date</label>
              <input
                type="date"
                name="expiryDate"
                value={formData.expiryDate}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <label>Toxicity Classification</label>
              <input
                type="text"
                name="toxicityClassification"
                value={formData.toxicityClassification}
                onChange={handleChange}
                placeholder="Enter Toxicity Classification"
              />
            </div>

            {/* Row 4 */}
            <div className="input-group">
              <label>Customer Care Details</label>
              <textarea
                name="customerCare"
                value={formData.customerCare}
                onChange={handleChange}
                placeholder="Enter Customer Care Info"
                rows={3}
              />
            </div>

            <div className="input-group">
              <label>Antidote Statement</label>
              <textarea
                name="antidoteStatement"
                value={formData.antidoteStatement}
                onChange={handleChange}
                placeholder="Enter Antidote Statement"
                rows={3}
              />
            </div>

            {/* Row 5 */}
            <div className="input-group">
              <label>Registration Number</label>
              <input
                type="text"
                name="registrationNumber"
                value={formData.registrationNumber}
                onChange={handleChange}
                placeholder="Enter Registration No."
              />
            </div>

            <div className="input-group">
              <label>Marketed By</label>
              <input
                type="text"
                name="marketedBy"
                value={formData.marketedBy}
                onChange={handleChange}
                placeholder="Enter Company Name"
              />
            </div>

            {/* Row 6 */}
            <div className="input-group">
              <label>Manufacturer Name</label>
              <input
                type="text"
                name="manufacturerName"
                value={formData.manufacturerName}
                onChange={handleChange}
                placeholder="Enter Manufacturer Name"
              />
            </div>

            <div className="input-group">
              <label>Product Label & Leaflets</label>
              <textarea
                name="productLabelLeaflets"
                value={formData.productLabelLeaflets}
                onChange={handleChange}
                placeholder="Enter Product Label & Leaflet Info"
                rows={3}
              />
            </div>
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Submitting..." : "Submit & Generate QR"}
          </button>
        </form>

        {qrData && (
          <div className="qr-section">
            <h3>Generated QR Code</h3>
            <QRCode value={qrData} size={180} />
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductForm;
