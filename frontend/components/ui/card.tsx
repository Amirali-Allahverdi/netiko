"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

type CardProps = React.ComponentProps<"div">

function Card({ className, ...props }: CardProps) {
  return (
    <div
      data-slot="card"
      className={cn(
        "relative rounded-2xl border border-transparent bg-card text-card-foreground shadow-sm",
        className
      )}
      {...props}
    />
  )
}

export { Card }
