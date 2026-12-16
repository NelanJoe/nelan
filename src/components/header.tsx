import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import {
  MenuIcon,
  HomeIcon,
  FolderGit2Icon,
  BookOpenIcon,
  MailIcon,
  XIcon,
  ArrowUpRightIcon,
} from "lucide-react";
import { Icon } from "@iconify/react";
import { useTranslations } from "next-intl";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerTrigger,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { Separator } from "@/components/ui/separator";
import { useMediaQuery } from "@/hooks/use-media-query";
import { PROJECTS, SOCIAL_LINKS } from "@/constants";
import NavLink from "./nav-link";
import LocaleSwitcher from "./locale-switcher";
import { ModeToggle } from "./mode-toggle";

export default function Header() {
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 24);

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });

    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  return (
    <header
      className={`sticky top-4 z-50 mx-auto mt-4 w-[calc(100%-2rem)] transition-all duration-300 ease-out motion-reduce:transition-none ${
        isScrolled ? "max-w-2xl" : "max-w-3xl"
      }`}
    >
      <nav
        className={`flex items-center justify-between rounded-2xl border border-black/5 bg-white/70 shadow-sm backdrop-blur-3xl transition-all duration-300 ease-out motion-reduce:transition-none dark:border-white/10 dark:bg-zinc-900/70 ${
          isScrolled ? "h-14 px-4" : "h-16 px-4"
        }`}
      >
        <div className="flex items-center space-x-5">
          <Link href="/">
            <Avatar>
              <AvatarFallback>Ne</AvatarFallback>
              <AvatarImage
                src="https://avatars.githubusercontent.com/u/49295389?v=4"
                alt="avatar"
                decoding="async"
                loading="lazy"
                width={32}
                height={32}
              />
            </Avatar>
          </Link>
          {isDesktop && <DesktopView />}
        </div>
        <div className="flex items-center space-x-2">
          {!isDesktop && <MobileView />}
          <LocaleSwitcher />
          <ModeToggle />
        </div>
      </nav>
    </header>
  );
}

const DesktopView = () => {
  const t = useTranslations("Header");

  return (
    <div className="flex h-5 items-center gap-4">
      <NavLink href="/">{t("nav.home")}</NavLink>
      <Separator
        orientation="vertical"
        className="bg-slate-300/60 dark:bg-indigo-500"
      />
      <NavLink href="/projects">{t("nav.projects")}</NavLink>
      <Separator
        orientation="vertical"
        className="bg-slate-300/60 dark:bg-indigo-500"
      />
      <NavLink href="/blog">{t("nav.blog")}</NavLink>
      <Separator
        orientation="vertical"
        className="bg-slate-300/60 dark:bg-indigo-500"
      />
      <NavLink href="/contact">{t("nav.contact")}</NavLink>
    </div>
  );
};

const MobileView = () => {
  const t = useTranslations("Header");
  const tSocials = useTranslations("Socials");
  const github = SOCIAL_LINKS.find((link) => link.label === "Github");
  const linkedin = SOCIAL_LINKS.find((link) => link.label === "LinkedIn");

  return (
    <div>
      <Drawer>
        <DrawerTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="size-9 rounded-xl border border-border/70 bg-background/80 shadow-sm transition-colors hover:bg-accent"
            aria-label={t("drawer.open")}
            aria-haspopup="dialog"
          >
            <MenuIcon className="size-5" aria-hidden="true" />
          </Button>
        </DrawerTrigger>
        <DrawerContent className="max-h-[min(88dvh,42rem)] overflow-y-auto rounded-t-[1.5rem] border-border/70 pb-[env(safe-area-inset-bottom)] shadow-2xl">
          <DrawerHeader className="flex-row items-center justify-between px-6 pb-3 pt-5 text-left">
            <DrawerTitle className="text-xl">{t("drawer.title")}</DrawerTitle>
            <DrawerClose asChild>
              <Button
                type="button"
                variant="secondary"
                size="icon"
                className="size-11 rounded-full"
                aria-label={t("drawer.close")}
              >
                <XIcon className="size-5" aria-hidden="true" />
              </Button>
            </DrawerClose>
          </DrawerHeader>

          <div className="mx-auto w-full max-w-2xl px-6 pb-5 pt-1">
            <div className="mb-5 flex items-center gap-4 rounded-2xl border bg-muted/30 p-4 shadow-sm">
              <Avatar className="size-16 border-2 border-background shadow-sm">
                <AvatarFallback>Ne</AvatarFallback>
                <AvatarImage
                  src="https://avatars.githubusercontent.com/u/49295389?v=4"
                  alt="Nelan"
                />
              </Avatar>
              <div className="min-w-0">
                <div className="mb-1 flex flex-wrap items-center gap-2">
                  <span className="text-lg font-semibold">Nelan</span>
                  <span className="inline-flex min-h-8 items-center gap-2 rounded-full border bg-background px-3 text-xs font-medium text-foreground">
                    <span
                      className="size-2 rounded-full bg-emerald-500"
                      aria-hidden="true"
                    />
                    {t("drawer.availability")}
                  </span>
                </div>
                <span className="text-sm text-muted-foreground">
                  {t("drawer.role")}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <MobileLink
                href="/"
                icon={<HomeIcon />}
              >
                {t("nav.home")}
              </MobileLink>
              <MobileLink
                href="/projects"
                icon={<FolderGit2Icon />}
                badge={String(PROJECTS.length).padStart(2, "0")}
              >
                {t("nav.projects")}
              </MobileLink>
              <MobileLink
                href="/blog"
                icon={<BookOpenIcon />}
                badge={t("drawer.notes")}
              >
                {t("nav.blog")}
              </MobileLink>
              <MobileLink
                href="/contact"
                icon={<MailIcon />}
              >
                {t("nav.contact")}
              </MobileLink>
            </div>

            <div className="mt-5 flex min-h-14 items-center justify-between gap-4 border-t pt-4">
              <span className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
                {t("drawer.connect")}
              </span>
              <div className="flex items-center gap-4">
                {github && (
                  <a
                    href={github.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-sm font-medium transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <Icon
                      icon={github.icon}
                      width={20}
                      aria-hidden="true"
                    />
                    {tSocials("github")}
                  </a>
                )}
                {linkedin && (
                  <a
                    href={linkedin.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-sm font-medium transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <Icon
                      icon={linkedin.icon}
                      width={20}
                      aria-hidden="true"
                    />
                    {tSocials("linkedin")}
                  </a>
                )}
              </div>
            </div>
          </div>
        </DrawerContent>
      </Drawer>
    </div>
  );
};

const MobileLink = ({
  href,
  icon,
  badge,
  children,
}: {
  href: string;
  icon: ReactNode;
  badge?: string;
  children: ReactNode;
}) => {
  const pathname = usePathname();
  const isActive = href === "/" ? pathname === "/" : pathname?.startsWith(href);

  return (
    <DrawerClose asChild>
      <Link
        href={href}
        aria-current={isActive ? "page" : undefined}
        className={`group flex min-h-34 flex-col justify-between rounded-2xl border p-4 text-left shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
          isActive
            ? "border-primary/20 bg-accent/70"
            : "border-border bg-background hover:bg-accent/50"
        }`}
      >
        <span className="flex w-full items-start justify-between">
          <span
            className={`[&_svg]:size-7 [&_svg]:stroke-[1.8] ${
              isActive ? "text-primary" : "text-muted-foreground"
            }`}
            aria-hidden="true"
          >
            {icon}
          </span>
          {badge ? (
            <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
              {badge}
            </span>
          ) : (
            <ArrowUpRightIcon
              className="size-5 text-muted-foreground/70 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          )}
        </span>
        <span className="flex w-full items-center justify-between gap-2 text-base font-semibold">
          {children}
          {badge && (
            <ArrowUpRightIcon
              className="size-5 shrink-0 text-muted-foreground/70 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          )}
          {isActive && (
            <span
              className="size-2.5 shrink-0 rounded-full bg-primary"
              aria-hidden="true"
            />
          )}
        </span>
      </Link>
    </DrawerClose>
  );
};
