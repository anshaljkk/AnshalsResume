import { useEffect } from "react";
import { Navigate } from "react-router-dom";

// /reset — clears all client-side Shopify + onboarding state so the visitor
// returns to a fresh unauth'd session (onboarding gate). Useful for testing
// and for sharing a "start over" link.
const Reset = () => {
  useEffect(() => {
    localStorage.removeItem("shopify_credentials");
    localStorage.removeItem("shopify_cart_id");
    localStorage.removeItem("shopify_demo_mode");
    localStorage.removeItem("onboarding_complete");
    sessionStorage.clear();
  }, []);

  return <Navigate to="/" replace />;
};

export default Reset;
