import { Monitor, Moon, Sun, SunMoon } from "lucide-react";
import { useTheme } from "next-themes";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const themes = ["light", "dark", "system"] as const;
type ThemeOption = (typeof themes)[number];

const themeIcons: Record<ThemeOption, typeof Sun> = {
  light: Sun,
  dark: Moon,
  system: Monitor,
};

export function ModeToggle() {
  const { setTheme, theme } = useTheme();
  const t = useTranslations("Theme");
  const selectedTheme = themes.find((option) => option === theme) ?? "system";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="size-9 rounded-xl border border-border/70 bg-background/80 shadow-sm transition-colors hover:bg-accent"
          aria-label={t("toggle")}
        >
          <SunMoon
            className="size-5 transition-transform duration-200"
            aria-hidden="true"
          />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" sideOffset={8} className="w-48 p-1.5">
        <DropdownMenuLabel className="px-2.5 py-2">
          {t("label")}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup
          value={selectedTheme}
          onValueChange={(value) => setTheme(value)}
        >
          {themes.map((option) => {
            const Icon = themeIcons[option];

            return (
              <DropdownMenuRadioItem
                key={option}
                value={option}
                className="data-[state=checked]:bg-accent min-h-11 cursor-pointer gap-3 rounded-md pr-3 pl-9 data-[state=checked]:font-medium"
              >
                <Icon className="size-4" aria-hidden="true" />
                {t(option)}
              </DropdownMenuRadioItem>
            );
          })}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
