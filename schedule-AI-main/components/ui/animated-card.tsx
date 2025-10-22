"use client"

import type React from "react"

import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"
import { forwardRef } from "react"

interface AnimatedCardProps extends React.ComponentProps<typeof Card> {
  delay?: number
  direction?: "up" | "down" | "left" | "right"
  scale?: boolean
}

const AnimatedCard = forwardRef<HTMLDivElement, AnimatedCardProps>(
  ({ className, delay = 0, direction = "up", scale = true, children, ...props }, ref) => {
    const directions = {
      up: { y: 30, x: 0 },
      down: { y: -30, x: 0 },
      left: { y: 0, x: 30 },
      right: { y: 0, x: -30 },
    }

    return (
      <motion.div
        ref={ref}
        initial={{
          opacity: 0,
          ...directions[direction],
          scale: scale ? 0.95 : 1,
        }}
        animate={{
          opacity: 1,
          y: 0,
          x: 0,
          scale: 1,
        }}
        transition={{
          duration: 0.6,
          delay,
          ease: [0.21, 0.47, 0.32, 0.98],
        }}
        whileHover={
          scale
            ? {
                scale: 1.02,
                y: -5,
                transition: { duration: 0.2 },
              }
            : undefined
        }
      >
        <Card className={cn("transition-shadow duration-300", className)} {...props}>
          {children}
        </Card>
      </motion.div>
    )
  },
)

AnimatedCard.displayName = "AnimatedCard"

export { AnimatedCard }
