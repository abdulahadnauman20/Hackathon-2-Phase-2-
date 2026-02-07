"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

const AvatarContext = React.createContext<{
  imageStatus: "loaded" | "error" | "loading"
  setImageStatus: (status: "loaded" | "error" | "loading") => void
} | null>(null)

const Avatar = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const [imageStatus, setImageStatus] = React.useState<"loaded" | "error" | "loading">("loading")
  return (
    <AvatarContext.Provider value={{ imageStatus, setImageStatus }}>
      <div
        ref={ref}
        className={cn(
          "relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full",
          className
        )}
        {...props}
      />
    </AvatarContext.Provider>
  )
})
Avatar.displayName = "Avatar"

const AvatarImage = React.forwardRef<
  HTMLImageElement,
  React.ImgHTMLAttributes<HTMLImageElement>
>(({ className, src, onLoad, onError, ...props }, ref) => {
  const ctx = React.useContext(AvatarContext)
  if (!ctx) return null

  const hasValidSrc = src && src.length > 0

  React.useEffect(() => {
    if (!hasValidSrc) ctx.setImageStatus("error")
  }, [hasValidSrc, ctx])

  if (!hasValidSrc) return null

  return (
    <img
      ref={ref}
      src={src}
      className={cn(
        "aspect-square h-full w-full object-cover",
        ctx.imageStatus !== "loaded" && "hidden",
        className
      )}
      onLoad={(e) => {
        ctx.setImageStatus("loaded")
        onLoad?.(e)
      }}
      onError={(e) => {
        ctx.setImageStatus("error")
        onError?.(e)
      }}
      {...props}
    />
  )
})
AvatarImage.displayName = "AvatarImage"

const AvatarFallback = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(({ className, ...props }, ref) => {
  const ctx = React.useContext(AvatarContext)
  const showFallback = !ctx || ctx.imageStatus !== "loaded"
  if (!showFallback) return null
  return (
    <span
      ref={ref}
      className={cn(
        "flex h-full w-full items-center justify-center rounded-full bg-muted text-sm font-medium",
        className
      )}
      {...props}
    />
  )
})
AvatarFallback.displayName = "AvatarFallback"

export { Avatar, AvatarImage, AvatarFallback }
