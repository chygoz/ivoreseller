"use client";
import StoreLayoutWrapper from "@/components/store/store-layout-wrapper";
import { useStore } from "@/contexts/reseller-store-context";

interface StoreLayoutProps {
  children: React.ReactNode;
  params: {
    storeId: string;
  };
}

export default function StoreLayout({ children, params }: StoreLayoutProps) {
  const { store } = useStore();
  return <StoreLayoutWrapper store={store}>{children}</StoreLayoutWrapper>;
}
