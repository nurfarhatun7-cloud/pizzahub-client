import MenuBrowser from "@/components/MenuBrowser";

function pick(value) {
  return typeof value === "string" ? value : "";
}

export default async function BrowseMenuPage({ searchParams }) {
  const params = await searchParams;

  return <MenuBrowser initialCategory={pick(params?.category)} initialQuery={pick(params?.q)} />;
}