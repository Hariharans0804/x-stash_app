import { API_HOST } from "@env";
import { getFromStorage } from "./mmkvStorage";

// common API function
export const apiCall = async ({ endpoint, method = "GET", body = null, token = true }) => {
  try {
    const headers = {};

    // 🔑 Add Authorization header only if token=true
    if (token) {
      const savedToken = getFromStorage("token");
      if (!savedToken) throw new Error("No token found");
      headers["Authorization"] = `Bearer ${savedToken}`;
    }

    // add content-type only if body exists
    if (body) {
      headers["Content-Type"] = "application/json";
    }

    // Log request info for debugging (do not print sensitive token value)
    try {
      const safeHeaders = Object.keys(headers || {}).reduce((acc, k) => {
        acc[k] = k === 'Authorization' ? '[REDACTED]' : headers[k];
        return acc;
      }, {});
      const bodyPreview = body ? (typeof body === 'string' ? body : JSON.stringify(body)) : undefined;
      console.log('API Request ->', method, `${API_HOST}${endpoint}`);
      console.log('API Request headers ->', Object.keys(headers || {}));
      if (bodyPreview) console.log('API Request body preview ->', bodyPreview);
    } catch (e) {
      // ignore logging errors
    }

    const response = await fetch(`${API_HOST}${endpoint}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
    console.log('method', method);
    console.log('response', response);
    
    // If server responded with non-2xx, try to parse error body and return useful info
    if (!response.ok) {
      let errorData = null;
      try {
        errorData = await response.json();
      } catch (e) {
        // ignore JSON parse errors
      }
      console.error("API HTTP error", response.status, errorData);
      return {
        success: false,
        status: response.status,
        error: (errorData && (errorData.message || errorData.error)) || `HTTP error ${response.status}`,
        errorData,
      };
    }

    // handle empty response (DELETE often returns 204)
    let data = null;
    try {
      data = await response.json();
    } catch {
      data = { success: true };
    }

    // Normalized success shape
    return { success: true, data };

  } catch (error) {
    console.error("API Error:", error);
    return { success: false, error: error.message };
  }
};


