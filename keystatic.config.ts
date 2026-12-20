import { config, fields, collection } from "@keystatic/core";

const isProd = import.meta.env.PROD;
const cloudProject =
  import.meta.env.PUBLIC_KEYSTATIC_CLOUD_PROJECT || "anjila/anjila";

export default config({
  storage: isProd
    ? {
        kind: "cloud",
      }
    : {
        kind: "local",
      },
  cloud: {
    project: cloudProject,
  },
  ui: {
    brand: { name: "Anjila Khadka — Portfolio" },
  },
  collections: {
    projects: collection({
      label: "Projects",
      slugField: "title",
      path: "src/content/projects/*",
      format: { data: "json" },
      schema: {
        title: fields.slug({ name: { label: "Project Title" } }),
        description: fields.text({
          label: "Location / Short Summary",
          multiline: true,
        }),
        year: fields.integer({
          label: "Year",
          defaultValue: new Date().getFullYear(),
          validation: { isRequired: true, min: 1990, max: 2100 },
        }),
        tags: fields.array(fields.text({ label: "Tag" }), {
          label: "Tags",
          itemLabel: (props) => props.value || "Tag",
        }),
        coverImage: fields.image({
          label: "Cover Image (Drag & Drop Upload)",
          directory: "public/images/portfolio",
          publicPath: "/images/portfolio/",
        }),
        coverImageUrl: fields.url({
          label: "Or External Cover Image URL (Optional)",
        }),
        contentSections: fields.array(
          fields.object({
            heading: fields.text({ label: "Section Heading" }),
            text: fields.text({ label: "Description Text", multiline: true }),
            image: fields.image({
              label: "Section Image (Drag & Drop Upload)",
              directory: "public/images/portfolio",
              publicPath: "/images/portfolio/",
            }),
            imageUrl: fields.url({
              label: "Or External Section Image URL (Optional)",
            }),
            layout: fields.select({
              label: "Section Layout",
              options: [
                { label: "Full Width", value: "full-width" },
                { label: "Text Left / Image Right", value: "text-left" },
                { label: "Text Right / Image Left", value: "text-right" },
              ],
              defaultValue: "full-width",
            }),
          }),
          {
            label: "Content Sections",
            itemLabel: (props) =>
              props.fields.heading.value ||
              props.fields.layout.value ||
              "Section",
          },
        ),
      },
    }),
    artworks: collection({
      label: "Artworks",
      slugField: "title",
      path: "src/content/artworks/*",
      format: { data: "json" },
      schema: {
        title: fields.slug({ name: { label: "Artwork Title" } }),
        description: fields.text({ label: "Description", multiline: true }),
        year: fields.integer({
          label: "Year",
          defaultValue: new Date().getFullYear(),
          validation: { isRequired: true, min: 1990, max: 2100 },
        }),
        tags: fields.array(fields.text({ label: "Tag" }), {
          label: "Tags",
          itemLabel: (props) => props.value || "Tag",
        }),
        image: fields.image({
          label: "Artwork Image (Drag & Drop Upload)",
          directory: "public/images/portfolio",
          publicPath: "/images/portfolio/",
        }),
        imageUrl: fields.url({
          label: "Or External Artwork Image URL (Optional)",
        }),
      },
    }),
  },
});
