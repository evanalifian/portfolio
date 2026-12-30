"use client";

import React from "react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { ChevronDownIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { sidebarNavGroups } from "../data";

export default function SidebarNav() {
  const pathname = usePathname();

  // Get the first segment of the current URL
  const currentPage = pathname.split("/")[1]?.toLowerCase() ?? "";

  // undefined = automatic mode, null = manually closed
  const [openGroup, setOpenGroup] = React.useState(undefined);

  // Reset to automatic mode when navigating to another page
  React.useEffect(() => {
    setOpenGroup(undefined);
  }, [pathname]);

  return (
    <aside className='text-sm md:sticky md:top-26.5 md:self-start'>
      {sidebarNavGroups.map((group) => (
        <Collapsible
          key={group.heading}
          open={
            openGroup === undefined
              ? currentPage === group.heading.toLowerCase()
              : openGroup === group.heading
          }
          onOpenChange={(isOpen) =>
            setOpenGroup(isOpen ? group.heading : null)
          }>
          <CollapsibleTrigger
            render={
              <Button variant='ghost' className='w-full'>
                {group.heading}
                <ChevronDownIcon className='ml-auto group-data-panel-open/button:rotate-180' />
              </Button>
            }
          />

          <CollapsibleContent className='pl-4'>
            {group.items.map((item) => (
              <Link key={item.name} href={item.url}>
                <Button variant='ghost' className='w-full justify-start'>
                  {item.name}
                </Button>
              </Link>
            ))}
          </CollapsibleContent>
        </Collapsible>
      ))}
    </aside>
  );
}
