import axios from "axios";
import type { Product } from "../types/product";

const API_URL = "http://localhost:5000/api/products";

export const addProduct = async (product: Product) => {
  const response = await axios.post(API_URL, product);
  return response.data;
};

export const getProducts = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

// Fetch single product by UID
// Get product by UID
export const getProductByUid = async (uid: string) => {
  const response = await axios.get(`${API_URL}/${uid}`);
  return response.data;
};

