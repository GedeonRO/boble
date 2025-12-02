import { redirect } from "next/navigation";

export default function Home() {
  redirect("/signup/step-1");
}
