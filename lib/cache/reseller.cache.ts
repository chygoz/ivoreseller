import { revalidateTag, revalidatePath } from "next/cache";

export const CACHE_TAGS = {
  RESELLER_DOMAIN: (subdomain: string) => `reseller-domain-${subdomain}`,
  RESELLER_BRANDING: (businessId: string) => `reseller-branding-${businessId}`,
  RESELLER_STORE: (businessId: string) => `reseller-store-${businessId}`,
} as const;

export const generateSubdomainFromName = (name: string): string => {
  return name.toLowerCase().replace(/\s+/g, "-");
};

export const invalidateResellerCache = async (params: {
  oldSubdomain?: string;
  newSubdomain?: string;
  businessId: string;
}) => {
  const { oldSubdomain, newSubdomain, businessId } = params;

  // Invalidate business-specific cache
  revalidateTag(CACHE_TAGS.RESELLER_BRANDING(businessId));
  revalidateTag(CACHE_TAGS.RESELLER_STORE(businessId));

  // Invalidate global reseller domains cache
  revalidateTag("reseller-domains");

  // If subdomain changed, invalidate both old and new domain caches
  if (oldSubdomain) {
    revalidateTag(CACHE_TAGS.RESELLER_DOMAIN(oldSubdomain));
  }

  if (newSubdomain && newSubdomain !== oldSubdomain) {
    revalidateTag(CACHE_TAGS.RESELLER_DOMAIN(newSubdomain));
  }

  // Revalidate the current path to refresh the UI
  revalidatePath("/dashboard/settings/branding");
};
