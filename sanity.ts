import createImageUrlBuilder from "@sanity/image-url";
import { createClient } from "@sanity/client";

export const config = {
  projectId: "hnupxss3",
  dataset: "production",
  apiVersion: "2023-05-03",
  useCdn: process.env.NODE_ENV === "production",
};

export const sanityClient = createClient(config);

export const urlFor = (source: any) =>
  createImageUrlBuilder(config).image(source);
