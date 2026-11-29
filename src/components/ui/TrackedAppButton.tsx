"use client";

import type { ComponentProps, MouseEvent } from "react";
import { Button } from "@/components/ui/Button";
import {
  trackConversionClick,
  type ConversionPlacement,
} from "@/lib/conversion";

type ButtonLinkProps = Extract<ComponentProps<typeof Button>, { href: string }>;

type TrackedAppButtonProps = ButtonLinkProps & {
  placement: ConversionPlacement;
  campaign: string;
  trackingLabel?: string;
};

export function TrackedAppButton({
  href,
  placement,
  campaign,
  trackingLabel,
  onClick,
  children,
  ...rest
}: TrackedAppButtonProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    trackConversionClick({
      placement,
      campaign,
      targetUrl: href,
      label: trackingLabel,
    });
    onClick?.(event);
  };

  return (
    <Button href={href} {...rest} onClick={handleClick}>
      {children}
    </Button>
  );
}
