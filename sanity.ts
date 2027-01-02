import { createClient } from "@sanity/client";
import { sanityConfig } from "./config/sanity";

export const sanityClient = createClient({
  ...sanityConfig,
  apiVersion: "2023-05-03",
  useCdn: process.env.NODE_ENV === "production",
});
