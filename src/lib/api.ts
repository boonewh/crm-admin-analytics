import toast from "react-hot-toast";

export const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api";

export async function apiFetch(path: string, options?: RequestInit) {
  try {
    const token = localStorage.getItem("admin_token");
    const res = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(options?.headers || {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    });

    if (res.status === 401) {
      toast.error("Unauthorized. Please log in again.");
      localStorage.removeItem("admin_token");
      localStorage.removeItem("admin_user");
      window.location.href = "/login";
      return res;
    }

    if (res.status === 403) {
      toast.error("Permission denied. Admin access required.");
      return res;
    }

    if (!res.ok) {
      let errorMessage = `Error: ${res.status}`;

      try {
        const contentType = res.headers.get("content-type");

        if (contentType && contentType.includes("application/json")) {
          const errorData = await res.json();
          errorMessage = errorData.error || errorData.message || errorMessage;
        } else {
          const text = await res.text();

          if (text.includes("<!DOCTYPE") || text.includes("<html")) {
            errorMessage = `Backend error: The server returned an error page. The endpoint may not exist.`;
          } else {
            errorMessage = `Error: ${res.status} ${text}`;
          }
        }
      } catch (parseError) {
        errorMessage = `Error: ${res.status} - Unable to read error details`;
      }

      toast.error(errorMessage);
    }

    return res;
  } catch (networkError) {
    if (networkError instanceof TypeError && networkError.message.includes("fetch")) {
      toast.error("Unable to connect to server. Please check your connection.");
    } else {
      toast.error("An unexpected error occurred. Please try again.");
    }

    throw networkError;
  }
}

export async function apiFetchJson(path: string, options?: RequestInit) {
  try {
    const res = await apiFetch(path, options);

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    const contentType = res.headers.get("content-type");
    if (!contentType || !contentType.includes("application/json")) {
      toast.error("Server returned unexpected data format");
      throw new Error("Expected JSON response");
    }

    return await res.json();
  } catch (error) {
    if (error instanceof SyntaxError) {
      toast.error("Server returned invalid data. Please refresh or contact support.");
      throw new Error("JSON parsing failed");
    }
    throw error;
  }
}
