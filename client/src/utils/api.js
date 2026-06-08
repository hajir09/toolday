// src/utils/api.js

/**
 * Base URL API diambil dari variabel environment (.env)
 * Pada React Vite, variabel env diakses melalui import.meta.env
 */
export const API_URL = import.meta.env.VITE_API_URL;

/**
 * Fungsi pembantu untuk melakukan HTTP POST Request ke backend PHP
 * 
 * @param {string} endpoint - Path API spesifik, contoh: '/media-process/image-converter.php'
 * @param {FormData} formData - Data file atau input untuk diproses PHP
 * @returns {Promise<any>}
 */
export const postDataToApi = async (endpoint, formData) => {
  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      method: 'POST',
      body: formData,
      // Jangan set Content-Type header jika menggunakan FormData agar browser menset boundary otomatis
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    // Mengembalikan JSON respons dari PHP
    return await response.json();
  } catch (error) {
    console.error('API Error:', error);
    return {
      status: 'error',
      message: 'Gagal terhubung ke server backend.'
    };
  }
};
