import { useEffect } from "react";
import axios from "axios";
import { useAuthStore } from "./authStore";

export function useAuth() {
  // logout, token, refreshToken
  const logout = useAuthStore((state) => state.logout);
  const accessToken = useAuthStore((state) => state.token);
  const refreshToken = useAuthStore((state) => state.refreshToken);

  async function refreshAccessToken(refreshToken: string) {
    try {
      const result = await axios.post(
        ``,
        {
          refresh_token: refreshToken,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      if (!result.data) {
        console.log();
      }
      // set localstorage
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.error(
          "API request failed:",
          error.response?.status,
          error.message,
        );
        alert(error.message);
      }
      throw error;
    }
  }

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;

    const scheduleRefresh = async () => {
      if (!accessToken || !refreshToken) {
        return;
      }

      try {
        // Decode JWT payload
        const payload = JSON.parse(atob(accessToken.split(".")[1]));

        // JWT expiration is in seconds
        const expirationTime = payload.exp * 1000;

        // Refresh 60 seconds before expiration
        const refreshTime = expirationTime - Date.now() - 60000;

        if (refreshTime <= 0) {
          // Token is about to expire or already expired
          await refreshAccessToken(refreshToken);

          // Schedule another refresh with the new tokens
          scheduleRefresh();

          return;
        }

        // Schedule automatic refresh
        timeoutId = setTimeout(async () => {
          try {
            await refreshAccessToken(refreshToken);

            // Schedule the next refresh
            scheduleRefresh();
          } catch (error) {
            console.error("Token refresh failed:", error);
            logout();
          }
        }, refreshTime);
      } catch (error) {
        console.error("Authentication error:", error);
        logout();
      }
    };

    scheduleRefresh();

    return () => {
      clearTimeout(timeoutId);
    };
  }, [logout, accessToken, refreshToken]);
}
