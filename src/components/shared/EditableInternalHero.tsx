"use client";

import { useMemo } from "react";
import { EditableHeroBanner } from "@agencia/m2z-control";
import { motion } from "framer-motion";
import { Copy } from "@/components/editor/Copy";
import { useHeroBanner } from "@/components/editor/useHeroBanner";
import { usePageContextOptional } from "@/context/PageContext";
import { useEditSessionActive } from "@/lib/m2z/edit-session";
import { useM2ZControl } from "@/lib/m2z";
import { DEFAULT_INTERNAL_HERO_BANNER, mergeHeroBanner } from "@/lib/snapshots/hero-banner";
import { unwrapUrl } from "@/lib/html";
import { cn, LAYOUT } from "@/lib/utils";

interface EditableInternalHeroProps {
  titlePath: string;
  subtitlePath?: string;
  className?: string;
}

function InternalHeroContent({
  titlePath,
  subtitlePath,
}: Pick<EditableInternalHeroProps, "titlePath" | "subtitlePath">) {
  return (
    <div className="relative py-20 pt-40">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="absolute inset-0 -z-10 opacity-10 bg-[radial-gradient(circle_at_center,_white_1px,_transparent_1px)] [background-size:24px_24px]" />
        <Copy
          path={titlePath}
          viewClassName="mb-6 block text-4xl font-bold md:text-5xl lg:text-6xl text-white"
        />
        {subtitlePath ? (
          <Copy
            path={subtitlePath}
            viewClassName="mx-auto block w-full max-w-3xl text-xl font-light leading-relaxed text-blue-100 md:text-2xl"
          />
        ) : null}
      </motion.div>
    </div>
  );
}

function EditableInternalHeroView({
  titlePath,
  subtitlePath,
  className,
}: EditableInternalHeroProps) {
  const ctx = usePageContextOptional();
  const hero = useMemo(
    () =>
      mergeHeroBanner(
        ctx?.state.hero as Record<string, unknown> | undefined,
        DEFAULT_INTERNAL_HERO_BANNER,
      ),
    [ctx?.state.hero],
  );

  return (
    <EditableHeroBanner
      mode="view"
      backgroundImage={unwrapUrl(hero.backgroundImage) || ""}
      overlayVariant={hero.overlayVariant}
      overlayColor={hero.overlayColor}
      overlayColor2={hero.overlayColor2}
      overlayOpacity={hero.overlayOpacity}
      overlayColorsInverted={hero.overlayColorsInverted}
      backgroundPositionX={hero.posX}
      backgroundPositionY={hero.posY}
      backgroundScale={hero.scale}
      contentAlign={hero.contentAlign}
      contentMaxWidthCh={hero.contentMaxWidthCh}
      contentClassName={hero.contentClassName ?? LAYOUT.container}
      minHeight="auto"
      className={cn("bg-secondary text-white", className)}
    >
      <InternalHeroContent titlePath={titlePath} subtitlePath={subtitlePath} />
    </EditableHeroBanner>
  );
}

function EditableInternalHeroEdit({
  titlePath,
  subtitlePath,
  className,
}: EditableInternalHeroProps) {
  const { EditableHeroBanner } = useM2ZControl();
  const { bannerProps } = useHeroBanner(DEFAULT_INTERNAL_HERO_BANNER);

  return (
    <EditableHeroBanner
      {...bannerProps}
      minHeight="auto"
      className={cn("bg-secondary text-white", className)}
    >
      <InternalHeroContent titlePath={titlePath} subtitlePath={subtitlePath} />
    </EditableHeroBanner>
  );
}

export function EditableInternalHero(props: EditableInternalHeroProps) {
  const editSession = useEditSessionActive();
  if (!editSession) return <EditableInternalHeroView {...props} />;
  return <EditableInternalHeroEdit {...props} />;
}
