// src/api/client.js
import axios from "axios";

// ⬇︎ 본인 환경에 맞게 바꾸세요
const BASE_URL = "http://172.20.30.64:3000/"; // Android 에뮬레이터 예시

export const api = axios.create({
  baseURL: BASE_URL,
  timeout: 8000,
  headers: { "Content-Type": "application/json" },
});

// (선택) 공통 에러 처리
api.interceptors.response.use(
  (res) => res,
  (err) => {
    const msg = err?.response?.data?.message || err.message || "요청 실패";
    return Promise.reject(new Error(msg));
  }
);