// src/api/items.js
import { api } from "./client";

export const getItems = async () => {
  const { data } = await api.get("/items");     // GET 전체 -> http://1.1.1.1:3000/items
  return data;
};

export const getItem = async (id) => {
  const { data } = await api.get(`/items/${id}`); // GET 단건
  return data;
};

export const createItem = async (name,description,price) => {
  const  {data}  = await api.post("/items", { 
    name,
    description,
    price, 
  }); // POST 생성
  return data;
};

export const updateItem = async (id, name,description,price) => {
  const { data } = await api.put(`/items/${id}`, { 
    name,
    description,
    price
  }); // PUT 수정
  return data;
};

export const deleteItem = async (id) => {
  const res = await api.delete(`/items/${id}`); // DELETE
  if (res.status !== 200 && res.status !== 204) {
    throw new Error("삭제 실패");
  }
  return true;
};