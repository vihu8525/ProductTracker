export interface Product {
  productName: string;
  uid: string;
  batch: string;
  manufacturedDate: string;  // ISO date string
  expiryDate: string;        // ISO date string
  toxicityClassification: string;
  customerCare: string;
  antidoteStatement: string;
  registrationNumber: string;
  marketedBy: string;
  manufacturerName: string;
  productLabelLeaflets: string;
}
