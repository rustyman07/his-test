import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { ReactNode, useState } from "react";

type MenuItem = {
  label: string;
  icon?: ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: "default" | "danger";
  disabled?: boolean;
};

interface Props {
  trigger: ReactNode;
  items: MenuItem[];
}

export function AppDropdownMenu({ trigger, items }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <DropdownMenu.Root open={open} onOpenChange={setOpen}>
      {/* Trigger */}
      <DropdownMenu.Trigger asChild>{trigger}</DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          className="w-56 bg-white border shadow-xl rounded-md p-1 z-[9999]"
          sideOffset={6}
          align="end"
          avoidCollisions
        >
          {items.map((item, idx) => {
            const base =
              "flex items-center gap-2 px-3 py-2 text-sm rounded-md select-none outline-none transition";

            const variant =
              item.variant === "danger"
                ? "text-red-600 hover:bg-red-50"
                : "text-gray-700 hover:bg-gray-100";

            const disabled = item.disabled
              ? "opacity-50 pointer-events-none"
              : "";

            // 🟡 CLOSE MENU HELPER
            const closeAndRun = () => {
              setOpen(false);
              item.onClick?.();
            };

            // 🔵 LINK ITEM
            if (item.href) {
              return (
                <DropdownMenu.Item key={idx} asChild>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`${base} ${variant} ${disabled}`}
                  >
                    {item.icon}
                    {item.label}
                  </a>
                </DropdownMenu.Item>
              );
            }

            // 🟢 ACTION ITEM
            return (
              <DropdownMenu.Item
                key={idx}
                onSelect={(e) => {
                  e.preventDefault();
                  closeAndRun();
                }}
                className={`${base} ${variant} ${disabled}`}
              >
                {item.icon}
                {item.label}
              </DropdownMenu.Item>
            );
          })}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
