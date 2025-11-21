import { removeDot } from "@/utils/remote-dot";
import { cookies } from "next/headers";

export function setCrossDomainCookie(
  name: string,
  value: string,
  options: any = {}
) {
  const mainDomain = removeDot(
    process.env.NEXT_PUBLIC_ROOT_DOMAIN || "resellerivo.com"
  );
  const isProd = process.env.NODE_ENV === "production";

  cookies().set({
    name,
    value,
    ...options,
    domain: isProd ? `.${mainDomain}` : undefined, // Dot prefix makes it work for all subdomains
    path: "/",
    secure: isProd,
    httpOnly: true,
    sameSite: "lax",
  });
}

export function getCrossDomainCookie(name: string) {
  return cookies().get(name)?.value;
}

export function deleteCrossDomainCookie(name: string) {
  const mainDomain = removeDot(
    process.env.NEXT_PUBLIC_ROOT_DOMAIN || "resellerivo.com"
  );
  const isProd = process.env.NODE_ENV === "production";

  cookies().delete({
    name,
    domain: isProd ? `.${mainDomain}` : undefined,
    path: "/",
  });
}
