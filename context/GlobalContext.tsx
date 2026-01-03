"use client";

import React, { createContext, useContext, useMemo, useState } from "react";

type ToastType = "success" | "error" | "info";

type ToastState = {
  open: boolean;
  type: ToastType;
  message: string;
};

type ContactStatus = {
  loading: boolean;
  success: boolean;
  error: string | null;
};

type GlobalContextValue = {
  // Mobile menu
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (v: boolean) => void;
  toggleMobileMenu: () => void;

  // Contact form global state
  contactStatus: ContactStatus;
  setContactStatus: (s: ContactStatus) => void;

  // Toast
  toast: ToastState;
  showToast: (type: ToastType, message: string) => void;
  hideToast: () => void;
};

const GlobalContext = createContext<GlobalContextValue | null>(null);

export function GlobalProvider({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [contactStatus, setContactStatus] = useState<ContactStatus>({
    loading: false,
    success: false,
    error: null,
  });

  const [toast, setToast] = useState<ToastState>({
    open: false,
    type: "info",
    message: "",
  });

  const showToast = (type: ToastType, message: string) => {
    setToast({ open: true, type, message });
    // auto close
    window.setTimeout(() => {
      setToast((t) => ({ ...t, open: false }));
    }, 3000);
  };

  const hideToast = () => setToast((t) => ({ ...t, open: false }));

  const toggleMobileMenu = () => setMobileMenuOpen((v) => !v);

  const value = useMemo(
    () => ({
      mobileMenuOpen,
      setMobileMenuOpen,
      toggleMobileMenu,
      contactStatus,
      setContactStatus,
      toast,
      showToast,
      hideToast,
    }),
    [mobileMenuOpen, contactStatus, toast]
  );

  return <GlobalContext.Provider value={value}>{children}</GlobalContext.Provider>;
}

export function useGlobal() {
  const ctx = useContext(GlobalContext);
  if (!ctx) throw new Error("useGlobal must be used inside GlobalProvider");
  return ctx;
}
