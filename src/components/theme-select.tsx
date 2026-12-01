import { getThemeByValue } from "ixia-ui-react/hooks";
import type { ThemeValue } from "ixia-ui-react/hooks";
import {
  Select,
  SelectItem,
  SelectList,
  SelectPopup,
  SelectTitle,
  SelectTrigger,
  SelectValue,
} from "ixia-ui-react/select";
import { cn } from "ixia-ui-react/utils";
import type { ComponentProps } from "react";

import { useTheme } from "@/hooks/use-theme";
import { themes } from "@/utils/themes";

type ThemeSelectProps = ComponentProps<typeof SelectTrigger>;

export function ThemeSelect({ className, ref, ...props }: ThemeSelectProps) {
  const { theme, setTheme } = useTheme(),
    handleThemeChange = (value: ThemeValue | null) => {
      if (value === null) {
        return;
      }

      setTheme(value);
    };

  return (
    <Select<ThemeValue>
      items={themes}
      value={theme}
      onValueChange={handleThemeChange}
      isItemEqualToValue={(itemValue, value) => itemValue === value}
      itemToStringLabel={(value) => getThemeByValue(value, themes)?.label ?? value}
      itemToStringValue={(value) => value}
    >
      <SelectTrigger variant="ghost" className={cn("", className)} ref={ref} {...props}>
        <SelectValue>
          {(value: ThemeValue) => {
            const selectedTheme = getThemeByValue(value, themes);
            if (!selectedTheme) {
              return undefined;
            }
            return <selectedTheme.icon />;
          }}
        </SelectValue>
      </SelectTrigger>
      <SelectPopup className="z-99">
        <SelectList>
          {themes.map((themeOption) => (
            <SelectItem key={themeOption.value} value={themeOption.value}>
              <SelectTitle>
                <themeOption.icon />
                {themeOption.label}
              </SelectTitle>
            </SelectItem>
          ))}
        </SelectList>
      </SelectPopup>
    </Select>
  );
}
