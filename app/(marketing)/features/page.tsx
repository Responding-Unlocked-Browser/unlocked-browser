import { redirect } from "next/navigation";

// The site is one page now; everything about the product lives on the home page.
export default function FeaturesPage() {
  redirect("/#what-you-get");
}
