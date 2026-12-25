import { startTransition, useState, type ComponentProps } from "react";
import { Input } from "@/components/ui/input";

/**
 * A search box that keeps the typed text to itself, so a keystroke redraws only
 * the box. The page is told through a transition, which React can interrupt
 * when the next key arrives.
 */
export function SearchInput({
  onSearch,
  ...props
}: Omit<ComponentProps<typeof Input>, "value" | "onChange"> & {
  onSearch: (value: string) => void;
}) {
  const [text, setText] = useState("");
  return (
    <Input
      {...props}
      value={text}
      onChange={(e) => {
        const value = e.target.value;
        setText(value);
        startTransition(() => onSearch(value));
      }}
    />
  );
}
