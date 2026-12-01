"use client";

import { useMemo, useState } from "react";
import { Check, Moon, RotateCcw, Star, Sun, Monitor, type LucideIcon } from "lucide-react";

import { singerThemes, type SingerTheme } from "../lib/singer-themes";
import { messages, type Locale } from "../lib/i18n";
import type { ColorMode } from "../lib/theme-engine";
import { useSingerTheme } from "./theme-provider";

const groupOrder: SingerTheme["group"][] = ["default", "crypton", "vsinger"];

function getThemeName(theme: SingerTheme, locale: Locale) {
  if (locale === "en") return theme.nameEn;
  if (locale === "ja") return theme.nameJa;
  return theme.name;
}

function getGroupLabel(group: SingerTheme["group"], locale: Locale) {
  if (group === "default") {
    return locale === "zh-CN" ? "GCGS 默认主题" : locale === "ja" ? "GCGS デフォルト" : "GCGS Default";
  }
  if (group === "crypton") return "Crypton Future Media";
  return "VSinger";
}

export function SingerThemeSelector({ locale }: { locale: Locale }) {
  const t = messages[locale].theme;
  const {
    characterId,
    colorMode,
    setCharacterId,
    setColorMode,
    resetTheme,
    savedCharacters,
    toggleSavedCharacter,
  } = useSingerTheme();
  const [favoritesOnly, setFavoritesOnly] = useState(false);

  const visibleThemes = useMemo(
    () => singerThemes.filter((theme) => !favoritesOnly || savedCharacters.includes(theme.id)),
    [favoritesOnly, savedCharacters],
  );

  const activeTheme = singerThemes.find((theme) => theme.id === characterId) ?? singerThemes[0];
  const activeName = getThemeName(activeTheme, locale);

  const modeOptions: { id: ColorMode; label: string; Icon: LucideIcon }[] = [
    { id: "light", label: t.light, Icon: Sun },
    { id: "dark", label: t.dark, Icon: Moon },
    { id: "system", label: t.system, Icon: Monitor },
  ];

  const groupTitles: Record<SingerTheme["group"], string> = {
    default: getGroupLabel("default", locale),
    crypton: getGroupLabel("crypton", locale),
    vsinger: getGroupLabel("vsinger", locale),
  };

  return (
    <section className="space-y-6" aria-label={t.appearance}>
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(18rem,0.72fr)]">
        <div className="rounded-[24px] bg-[var(--md-sys-color-surface-container-low)] p-6 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.12em] text-[var(--md-sys-color-primary)]">{t.personalization}</p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight">{t.appearance}</h3>
              <p className="mt-2 max-w-xl text-sm leading-6 text-[var(--md-sys-color-on-surface-variant)]">{t.description}</p>
            </div>
            <button
              type="button"
              onClick={resetTheme}
              className="md3-state-layer md3-button inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--md-sys-color-outline)] px-4 text-sm font-semibold text-[var(--md-sys-color-on-surface)]"
            >
              <RotateCcw size={16} aria-hidden="true" />
              {t.resetTheme}
            </button>
          </div>

          <div className="mt-7">
            <p className="mb-3 text-sm font-semibold">{t.colorMode}</p>
            <div className="inline-flex flex-wrap gap-1 rounded-full bg-[var(--md-sys-color-surface-container)] p-1">
              {modeOptions.map(({ id, label, Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setColorMode(id)}
                  aria-pressed={colorMode === id}
                  className={`md3-state-layer md3-button inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold ${
                    colorMode === id
                      ? "bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)]"
                      : "text-[var(--md-sys-color-on-surface-variant)]"
                  }`}
                >
                  <Icon size={16} aria-hidden="true" />
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-[24px] bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)]">
          <div className="flex h-full flex-col justify-between gap-5 p-6 sm:p-7">
            <div>
              <p className="text-xs font-semibold tracking-[0.12em] opacity-75">{t.currentTheme}</p>
              <h3 className="mt-2 text-3xl font-semibold tracking-tight">{activeName}</h3>
              <p className="mt-2 text-sm leading-6 opacity-85">{activeTheme.descriptions[locale]}</p>
            </div>
            <div className="flex items-end justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="h-10 w-10 rounded-xl border border-current/20" style={{ backgroundColor: activeTheme.seed }} title={activeTheme.seed} />
                <span className="h-10 w-10 rounded-xl border border-current/20" style={{ backgroundColor: activeTheme.accent }} title={activeTheme.accent} />
              </div>
              <span className="rounded-full bg-[var(--md-sys-color-on-primary-container)]/10 px-3 py-1.5 font-mono text-xs">{activeTheme.seed}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-xl font-semibold tracking-tight">{t.choose}</h3>
          <p className="mt-1 text-sm text-[var(--md-sys-color-on-surface-variant)]">{t.collectionDescription}</p>
        </div>
        <div className="flex items-center gap-1 rounded-full bg-[var(--md-sys-color-surface-container)] p-1">
          <button
            type="button"
            onClick={() => setFavoritesOnly(false)}
            aria-pressed={!favoritesOnly}
            className={`md3-state-layer md3-button rounded-full px-4 py-2 text-sm font-medium ${!favoritesOnly ? "bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)]" : "text-[var(--md-sys-color-on-surface-variant)]"}`}
          >
            {t.showAll}
          </button>
          <button
            type="button"
            onClick={() => setFavoritesOnly(true)}
            aria-pressed={favoritesOnly}
            className={`md3-state-layer md3-button rounded-full px-4 py-2 text-sm font-medium ${favoritesOnly ? "bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)]" : "text-[var(--md-sys-color-on-surface-variant)]"}`}
          >
            <Star size={14} className="mr-1 inline" aria-hidden="true" />
            {t.showFavorites}
          </button>
        </div>
      </div>

      {groupOrder.map((group) => {
        const themes = visibleThemes.filter((theme) => theme.group === group);
        if (themes.length === 0) return null;

        return (
          <section key={group} aria-labelledby={`theme-group-${group}`} className="space-y-3">
            <h4 id={`theme-group-${group}`} className="text-sm font-semibold text-[var(--md-sys-color-on-surface-variant)]">{groupTitles[group]}</h4>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
              {themes.map((theme) => {
                const selected = characterId === theme.id;
                const saved = savedCharacters.includes(theme.id);
                const name = getThemeName(theme, locale);

                return (
                  <article key={theme.id} className={`relative overflow-hidden rounded-2xl border transition-colors ${selected ? "border-[var(--md-sys-color-primary)] bg-[var(--md-sys-color-secondary-container)]" : "border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-lowest)]"}`}>
                    <button
                      type="button"
                      onClick={() => setCharacterId(theme.id)}
                      aria-pressed={selected}
                      className="md3-state-layer block min-h-36 w-full p-4 pr-12 text-left sm:min-h-40 sm:p-5 sm:pr-12"
                    >
                      <div className="flex items-center gap-2">
                        <span className="h-8 w-8 shrink-0 rounded-xl border border-black/10" style={{ backgroundColor: theme.seed }} />
                        <span className="min-w-0 truncate text-sm font-semibold">{name}</span>
                      </div>
                      <p className={`mt-3 line-clamp-2 text-xs leading-5 ${selected ? "text-[var(--md-sys-color-on-secondary-container)]" : "text-[var(--md-sys-color-on-surface-variant)]"}`}>{theme.descriptions[locale]}</p>
                      <span className={`mt-3 inline-flex items-center gap-1 text-xs font-semibold ${selected ? "text-[var(--md-sys-color-on-secondary-container)]" : "text-[var(--md-sys-color-primary)]"}`}>
                        {selected ? <><Check size={14} aria-hidden="true" />{t.selected}</> : t.select}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleSavedCharacter(theme.id)}
                      aria-label={saved ? `${t.removeFromFavorites}: ${name}` : `${t.addToFavorites}: ${name}`}
                      aria-pressed={saved}
                      title={saved ? t.removeFromFavorites : t.addToFavorites}
                      className="md3-state-layer absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full text-[var(--md-sys-color-on-surface-variant)]"
                    >
                      <Star size={17} fill={saved ? "currentColor" : "none"} aria-hidden="true" />
                    </button>
                  </article>
                );
              })}
            </div>
          </section>
        );
      })}

      {visibleThemes.length === 0 && (
        <div className="rounded-2xl bg-[var(--md-sys-color-surface-container)] px-6 py-12 text-center">
          <Star size={28} className="mx-auto text-[var(--md-sys-color-on-surface-variant)]" aria-hidden="true" />
          <p className="mt-3 font-semibold">{t.noFavorites}</p>
          <p className="mt-1 text-sm text-[var(--md-sys-color-on-surface-variant)]">{t.saveHint}</p>
        </div>
      )}
    </section>
  );
}
