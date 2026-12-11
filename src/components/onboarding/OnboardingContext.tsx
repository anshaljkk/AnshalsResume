import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface ShopifyCredentials {
  storeDomain: string;
  accessToken: string;
}

interface OnboardingContextType {
  currentStep: number;
  setCurrentStep: (step: number) => void;
  isOnboardingComplete: boolean;
  completeOnboarding: () => void;
  shopifyCredentials: ShopifyCredentials | null;
  setShopifyCredentials: (credentials: ShopifyCredentials) => void;
  isShopifyConnected: boolean;
  setIsShopifyConnected: (connected: boolean) => void;
}

const OnboardingContext = createContext<OnboardingContextType | undefined>(undefined);

const ONBOARDING_COMPLETE_KEY = "onboarding_complete";
const SHOPIFY_CREDENTIALS_KEY = "shopify_credentials";

export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [isOnboardingComplete, setIsOnboardingComplete] = useState(() => {
    return localStorage.getItem(ONBOARDING_COMPLETE_KEY) === "true";
  });
  const [shopifyCredentials, setShopifyCredentials] = useState<ShopifyCredentials | null>(() => {
    const stored = localStorage.getItem(SHOPIFY_CREDENTIALS_KEY);
    return stored ? JSON.parse(stored) : null;
  });
  const [isShopifyConnected, setIsShopifyConnected] = useState(false);

  const completeOnboarding = () => {
    localStorage.setItem(ONBOARDING_COMPLETE_KEY, "true");
    setIsOnboardingComplete(true);
  };

  const handleSetShopifyCredentials = (credentials: ShopifyCredentials) => {
    localStorage.setItem(SHOPIFY_CREDENTIALS_KEY, JSON.stringify(credentials));
    setShopifyCredentials(credentials);
  };

  return (
    <OnboardingContext.Provider
      value={{
        currentStep,
        setCurrentStep,
        isOnboardingComplete,
        completeOnboarding,
        shopifyCredentials,
        setShopifyCredentials: handleSetShopifyCredentials,
        isShopifyConnected,
        setIsShopifyConnected,
      }}
    >
      {children}
    </OnboardingContext.Provider>
  );
}

export function useOnboarding() {
  const context = useContext(OnboardingContext);
  if (context === undefined) {
    throw new Error("useOnboarding must be used within an OnboardingProvider");
  }
  return context;
}
