import {
  argbFromHex,
  CorePalette,
  hexFromArgb,
  themeFromSourceColor,
} from "@material/material-color-utilities";
import type { SingerTheme } from "./singer-themes";

export type ColorMode = "light" | "dark" | "system";

type ThemeVariables = Record<string, string>;
type MaterialScheme = ReturnType<typeof themeFromSourceColor>["schemes"]["light"];

const WHITE = "#FFFFFF";
const BLACK = "#000000";

function color(value: number): string {
  return hexFromArgb(value).toUpperCase();
}

function luminance(hex: string): number {
  const channels =
    hex.replace("#", "").match(/.{2}/g)?.map((part) => parseInt(part, 16) / 255) ??
    [0, 0, 0];

  const linear = channels.map((channel) =>
    channel <= 0.04045
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4,
  );

  return (
    0.2126 * linear[0] +
    0.7152 * linear[1] +
    0.0722 * linear[2]
  );
}

function contrastRatio(foreground: string, background: string): number {
  const a = luminance(foreground);
  const b = luminance(background);

  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

/**
 * Keep Material's HCT on-colors whenever they meet WCAG AA.
 * Otherwise, choose whichever of black and white has better contrast.
 */
function accessibleOnColor(
  preferred: string,
  background: string,
): string {
  if (contrastRatio(preferred, background) >= 4.5) {
    return preferred;
  }

  return contrastRatio(BLACK, background) >=
    contrastRatio(WHITE, background)
    ? BLACK
    : WHITE;
}

function createPalette(
  theme: SingerTheme,
  mode: "light" | "dark",
): ThemeVariables {
  const seed = argbFromHex(theme.seed);

  // Generate the original Material dynamic color scheme.
  const dynamicTheme = themeFromSourceColor(seed);
  const scheme: MaterialScheme = dynamicTheme.schemes[mode];

  const role = (value: number) => color(value);

  // CorePalette provides the neutral tonal palette in MCU 0.4.0.
  // Its n1 palette is used to generate Material surface tones.
  const neutralPalette = CorePalette.of(seed).n1;

  const neutralTone = (tone: number) =>
    role(neutralPalette.tone(tone));

  const primary = role(scheme.primary);
  const secondary = role(scheme.secondary);
  const tertiary = role(scheme.tertiary);

  const primaryContainer = role(scheme.primaryContainer);
  const secondaryContainer = role(scheme.secondaryContainer);
  const tertiaryContainer = role(scheme.tertiaryContainer);

  const surface = role(scheme.surface);

  // Material 3 surface tonal values.
  // Light: 100, 96, 94, 92, 90
  // Dark:    4, 10, 12, 17, 22
  const surfaceContainerLowest = neutralTone(
    mode === "light" ? 100 : 4,
  );
  const surfaceContainerLow = neutralTone(
    mode === "light" ? 96 : 10,
  );
  const surfaceContainer = neutralTone(
    mode === "light" ? 94 : 12,
  );
  const surfaceContainerHigh = neutralTone(
    mode === "light" ? 92 : 17,
  );
  const surfaceContainerHighest = neutralTone(
    mode === "light" ? 90 : 22,
  );

  const surfaceTones = [
    surface,
    surfaceContainerLowest,
    surfaceContainerLow,
    surfaceContainer,
    surfaceContainerHigh,
    surfaceContainerHighest,
  ];

  const onSurface = role(scheme.onSurface);

  const safeOnSurface = surfaceTones.every(
    (tone) => contrastRatio(onSurface, tone) >= 4.5,
  )
    ? onSurface
    : accessibleOnColor(onSurface, surface);

  const onSurfaceVariant = role(scheme.onSurfaceVariant);

  const safeOnSurfaceVariant = surfaceTones.every(
    (tone) => contrastRatio(onSurfaceVariant, tone) >= 4.5,
  )
    ? onSurfaceVariant
    : safeOnSurface;

  return {
    "--gcgs-character-color": theme.seed,
    "--gcgs-character-accent": theme.accent,

    // Primary
    "--md-sys-color-primary": primary,
    "--md-sys-color-on-primary": accessibleOnColor(
      role(scheme.onPrimary),
      primary,
    ),
    "--md-sys-color-primary-container": primaryContainer,
    "--md-sys-color-on-primary-container": accessibleOnColor(
      role(scheme.onPrimaryContainer),
      primaryContainer,
    ),

    // Secondary
    "--md-sys-color-secondary": secondary,
    "--md-sys-color-on-secondary": accessibleOnColor(
      role(scheme.onSecondary),
      secondary,
    ),
    "--md-sys-color-secondary-container": secondaryContainer,
    "--md-sys-color-on-secondary-container": accessibleOnColor(
      role(scheme.onSecondaryContainer),
      secondaryContainer,
    ),

    // Tertiary
    "--md-sys-color-tertiary": tertiary,
    "--md-sys-color-on-tertiary": accessibleOnColor(
      role(scheme.onTertiary),
      tertiary,
    ),
    "--md-sys-color-tertiary-container": tertiaryContainer,
    "--md-sys-color-on-tertiary-container": accessibleOnColor(
      role(scheme.onTertiaryContainer),
      tertiaryContainer,
    ),

    // Error
    "--md-sys-color-error": role(scheme.error),
    "--md-sys-color-on-error": accessibleOnColor(
      role(scheme.onError),
      role(scheme.error),
    ),
    "--md-sys-color-error-container": role(scheme.errorContainer),
    "--md-sys-color-on-error-container": accessibleOnColor(
      role(scheme.onErrorContainer),
      role(scheme.errorContainer),
    ),

    // Background and surface
    "--md-sys-color-background": role(scheme.background),
    "--md-sys-color-on-background": accessibleOnColor(
      role(scheme.onBackground),
      role(scheme.background),
    ),

    "--md-sys-color-surface": surface,
    "--md-sys-color-on-surface": safeOnSurface,

    "--md-sys-color-surface-variant": role(scheme.surfaceVariant),
    "--md-sys-color-on-surface-variant": safeOnSurfaceVariant,

    // Surface Dim and Bright
    "--md-sys-color-surface-dim": neutralTone(
      mode === "light" ? 87 : 6,
    ),
    "--md-sys-color-surface-bright": neutralTone(
      mode === "light" ? 98 : 24,
    ),

    // Five Material 3 surface container levels
    "--md-sys-color-surface-container-lowest":
      surfaceContainerLowest,
    "--md-sys-color-surface-container-low":
      surfaceContainerLow,
    "--md-sys-color-surface-container":
      surfaceContainer,
    "--md-sys-color-surface-container-high":
      surfaceContainerHigh,
    "--md-sys-color-surface-container-highest":
      surfaceContainerHighest,

    // Outlines
    "--md-sys-color-outline": role(scheme.outline),
    "--md-sys-color-outline-variant": role(scheme.outlineVariant),

    // Inverse colors
    "--md-sys-color-inverse-surface": role(scheme.inverseSurface),
    "--md-sys-color-inverse-on-surface": accessibleOnColor(
      role(scheme.inverseOnSurface),
      role(scheme.inverseSurface),
    ),
    "--md-sys-color-inverse-primary": role(scheme.inversePrimary),

    // Utility colors
    "--md-sys-color-scrim": role(scheme.scrim),
    "--md-sys-color-shadow": role(scheme.shadow),

    // Supporting accents from the same dynamic tonal family
    "--gcgs-accent-pink": primary,
    "--gcgs-accent-blue": secondary,
    "--gcgs-accent-purple": tertiary,
    "--gcgs-accent-yellow": role(scheme.onSurfaceVariant),
  };
}

export function generateSingerTheme(
  theme: SingerTheme,
  mode: "light" | "dark",
): ThemeVariables {
  return createPalette(theme, mode);
}

export function getThemeMode(
  mode: ColorMode,
  systemPrefersDark: boolean,
): "light" | "dark" {
  if (mode === "system") {
    return systemPrefersDark ? "dark" : "light";
  }

  return mode;
}
