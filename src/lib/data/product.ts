
import axios from 'axios'
import { ProductRequest } from "@/type/productType"
import { CategoryRequest } from '@/type/categoryRequest'

const baseAPI = process.env.NEXT_PUBLIC_API_URL



export const fetchAllProducts = async () => {

    const res = await fetch(`${baseAPI}/products`)
    const data = await res.json()
    return data
}

export const getCategories = async () => {
  const res = await axios.get<CategoryRequest[]>(
    `${baseAPI}/categories`
  );
  return res.data;
};

export const uploadImageToServer = async (formData: FormData) => {
  const response = await axios.post(
    `${baseAPI}/files/upload`,
    formData
  );

  return response;
};

export async function uploadImages(images: any[]) {
  const uploads = images.map((img) => {
    const formData = new FormData();
    formData.append("file", img.file);
    return uploadImageToServer(formData);
  });

  const responses = await Promise.all(uploads);

  return responses.map((res) => res.data.location);
}

export const uploadProduct = (payload: ProductRequest) => {
  return axios.post(`${baseAPI}/products`, payload);
};