import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProductByUid } from "../services/api";
import "./ProductDetails.css";

const ProductDetails = () => {
  const { uid } = useParams();
  const [product, setProduct] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await getProductByUid(uid!);
        setProduct(data);
      } catch (err) {
        console.error(err);
        setError("Product not found or server error");
      }
    };
    if (uid) fetchProduct();
  }, [uid]);

  if (error) return <p className="error-text">{error}</p>;
  if (!product) return <p className="loading-text">Loading...</p>;

  return (
    <div className="product-detail-container">
      <div className="product-card">
         <div className="header">
         <div className="logo">
          {/* You can replace this text with <img src="your-logo.png" alt="Logo" /> */}
          <div className="logo-placeholder">LOGO</div>
        </div>
          <h1 className="product-title">{product.product_name}</h1>
         
        </div>

        <hr className="divider" />

        <div className="info-grid">
          <div className="info-item">
            <span className="label">Product Name</span>
            <span className="value">{product.product_name}</span>
          </div>
          <div className="info-item">
            <span className="label">Date of Manufacture</span>
            <span className="value">{product.manufactured_date}</span>
          </div>
          <div className="info-item">
            <span className="label">Expiry Date</span>
            <span className="value">{product.expiry_date}</span>
          </div>
          <div className="info-item">
            <span className="label">UID</span>
            <span className="value">{product.uid}</span>
          </div>
          <div className="info-item">
            <span className="label">Batch</span>
            <span className="value">{product.batch}</span>
          </div>
          <div className="info-item">
            <span className="label">Toxicity Classification</span>
            <span className="value">{product.toxicity_classification}</span>
          </div>
          <div className="info-item">
            <span className="label">Customer Care Details</span>
            <span className="value">{product.customer_care}</span>
          </div>
          <div className="info-item">
            <span className="label">Antidote Statement</span>
            <span className="value">{product.antidote_statement}</span>
          </div>
          <div className="info-item">
            <span className="label">Registration Number</span>
            <span className="value">{product.registration_number}</span>
          </div>
          <div className="info-item">
            <span className="label">Marketed By</span>
            <span className="value">{product.marketed_by}</span>
          </div>
          <div className="info-item">
            <span className="label">Manufacturer Name</span>
            <span className="value">{product.manufacturer_name}</span>
          </div>
          <div className="info-item">
            <span className="label">Product Label & Leaflets</span>
            <span className="value">{product.product_label_leaflets}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
