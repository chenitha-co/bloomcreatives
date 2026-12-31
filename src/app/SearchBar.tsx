"use client";

import { useRouter } from "next/navigation";
import { FormEvent } from "react";
import { Search } from "lucide-react";
import s from "./home.module.css";

const routes: [RegExp, string][] = [
  [/price|package|cost/i, "/pricing"],
  [/template|store|canva/i, "/store"],
  [/poster|graphic|work|gallery|brand|logo/i, "/gallery"],
  [/contact|hire|project/i, "/contact"],
  [/about/i, "/about"]
];

export default function SearchBar() {
  const router = useRouter();
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = String(new FormData(event.currentTarget).get("q") ?? "");
    router.push(routes.find(([pattern]) => pattern.test(query))?.[1] ?? "/services");
  }
  return (
    <form className={s.search} onSubmit={submit} role="search">
      <Search aria-hidden="true" />
      <input name="q" aria-label="Search the site" placeholder="Search services, posters, templates" />
      <button type="submit">Search</button>
    </form>
  );
}
