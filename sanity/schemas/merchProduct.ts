export default {
  name: "merchProduct",
  title: "Merch",
  type: "document",
  fields: [
    { name: "title", title: "Product name", type: "string" },
    {
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Apparel", value: "apparel" },
          { title: "Accessory", value: "accessory" },
          { title: "Record / Vinyl", value: "record" },
          { title: "Other", value: "other" },
        ],
      },
    },
    { name: "image", title: "Product image", type: "image", options: { hotspot: true } },
    { name: "price", title: "Price (SEK)", type: "number" },
    { name: "description", title: "Short description", type: "text" },
    { name: "bandcampUrl", title: "Bandcamp URL", type: "url" },
    {
      name: "status",
      title: "Status",
      type: "string",
      options: {
        list: [
          { title: "Available", value: "available" },
          { title: "Coming soon", value: "coming" },
          { title: "Sold out", value: "soldOut" },
        ],
      },
    },
    { name: "sortOrder", title: "Sort order", type: "number" },
  ],
  orderings: [
    {
      title: "Sort order",
      name: "sortOrderAsc",
      by: [{ field: "sortOrder", direction: "asc" }],
    },
  ],
};
