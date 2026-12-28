"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";

const groups = [
  {
    heading: "Pages",
    items: [
      { label: "About", href: "/about" },
      { label: "Projects", href: "/projects" }
    ],
  }
];

export function SearchCommand({ className = "" }) {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((value) => !value);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const go = (href) => {
    setOpen(false);
    router.push(href);
  };

  return (
    <>
      <Button
        type='button'
        variant='outline'
        aria-label='Search'
        onClick={() => setOpen(true)}
        className={`h-10 w-10 cursor-pointer justify-center gap-2 rounded-lg text-muted-foreground md:w-64 md:justify-start md:px-3 ${className}`}>
        <Search className='size-4' />
        <span className='hidden md:inline'>Search...</span>
        <kbd className='ml-auto hidden rounded-lg border px-2 py-0.5 font-sans text-xs md:inline'>
          Ctrl + K
        </kbd>
      </Button>

      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        title='Search'
        description='Search pages or projects'>
        <Command>
          <CommandInput placeholder='Search pages or projects...' />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            {groups.map((group) => (
              <CommandGroup key={group.heading} heading={group.heading}>
                {group.items.map((item) => (
                  <CommandItem key={item.href} onSelect={() => go(item.href)}>
                    {item.label}
                  </CommandItem>
                ))}
              </CommandGroup>
            ))}
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  );
}
