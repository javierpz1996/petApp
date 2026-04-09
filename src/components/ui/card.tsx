import * as React from "react"
import Link from "next/link"

import { Badge } from "./badge"
import { Button } from "./button"
import { cn } from "@/lib/utils"

function Card({
  className,
  size = "default",
  ...props
}: React.ComponentProps<"div"> & { size?: "default" | "sm" }) {
  return (
    <div
      data-slot="card"
      data-size={size}
      className={cn(
        "group/card flex flex-col gap-6 overflow-hidden rounded-2xl bg-card py-6 text-sm text-card-foreground ring-1 ring-foreground/10 has-[>img:first-child]:pt-0 data-[size=sm]:gap-4 data-[size=sm]:py-4 *:[img:first-child]:rounded-t-xl *:[img:last-child]:rounded-b-xl",
        className
      )}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "group/card-header @container/card-header grid auto-rows-min items-start gap-2 rounded-t-xl px-6 group-data-[size=sm]/card:px-4 has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-6 group-data-[size=sm]/card:[.border-b]:pb-4",
        className
      )}
      {...props}
    />
  )
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn("font-heading text-base font-medium", className)}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className
      )}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("px-6 group-data-[size=sm]/card:px-4", className)}
      {...props}
    />
  )
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "flex items-center rounded-b-xl px-6 group-data-[size=sm]/card:px-4 [.border-t]:pt-6 group-data-[size=sm]/card:[.border-t]:pt-4",
        className
      )}
      {...props}
    />
  )
}

export type CardImageProps = {
  imageSrc?: string
  imageAlt?: string
  badgeText?: string
  title?: React.ReactNode
  description?: React.ReactNode
  actionLabel?: string
  /** Si viene, el botón del pie enlaza con Next.js `Link`. */
  actionHref?: string
}

export function CardImage({
  imageSrc = "https://avatar.vercel.sh/shadcn1",
  imageAlt = "Event cover",
  badgeText = "Featured",
  title = "Design systems meetup",
  description = "A practical talk on component APIs, accessibility, and shipping faster.",
  actionLabel = "View Event",
  actionHref,
}: CardImageProps = {}) {
  return (
    <Card className="relative mx-auto flex h-full w-full max-w-none flex-col rounded-none pt-0">
      <div className="relative min-h-[200px] w-full shrink-0 flex-[3] overflow-hidden">
        <div className="pointer-events-none absolute inset-0 z-10 bg-black/10" />
        <img
          src={imageSrc}
          alt={imageAlt}
          className="absolute inset-0 z-0 h-full w-full object-cover"
        />
      </div>
      <div className="flex min-h-0 flex-[2] flex-col">
        <CardHeader className="flex min-h-0 flex-1 flex-col gap-3 rounded-none">
          <div className="flex w-full items-center justify-between gap-2">
            <CardTitle className="min-w-0 flex-1">{title}</CardTitle>
            <Badge variant="secondary" className="shrink-0">
              {badgeText}
            </Badge>
          </div>
          <CardDescription className="line-clamp-4">{description}</CardDescription>
        </CardHeader>
        <CardFooter className="mt-auto shrink-0 rounded-none">
          {actionHref ? (
            <Button className="w-full" asChild>
              <Link href={actionHref}>{actionLabel}</Link>
            </Button>
          ) : (
            <Button className="w-full">{actionLabel}</Button>
          )}
        </CardFooter>
      </div>
    </Card>
  )
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
}
