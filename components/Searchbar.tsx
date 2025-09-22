"use client";

import { useEffect, useState } from "react";
import { Input } from "./ui/input";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useDebounce } from "@/lib/useDebounce";

const Searchbar = () => {
  const [search, setSearch] = useState("");
  const router = useRouter();
  const pathname = usePathname();

  const debouncedSearch = useDebounce(search, 500);

  useEffect(() => {
    if (debouncedSearch) {
      router.push(`/discover?search=${debouncedSearch}`);
    } else if (!debouncedSearch && pathname === "/discover") {
      router.push("/discover");
    }
  }, [debouncedSearch, pathname, router]);

  return (
    <div className="relative mt-8 block">
      <Input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="input-class py-6 pl-12 focus-visible:ring-offset-orange-1"
        placeholder="Search for a podcast"
        onLoad={() => {
          setSearch("");
        }}
      />
      <Image
        src="/icons/search.svg"
        alt="search"
        width={20}
        height={20}
        className="absolute left-4 top-3.5"
      />
    </div>
  );
};

export default Searchbar;
