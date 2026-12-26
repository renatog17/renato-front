import { useCallback } from 'react'
import { animate } from 'motion/mini'
import { useReducedMotion } from 'motion/react'

// The callback runs only when a new panel is mounted.
export function useEntrance(axis = 'Y') {
  const reduced = useReducedMotion()
  return useCallback(
    (node) => {
      if (node && !reduced) {
        animate(
          node,
          {
            opacity: [0, 1],
            transform: ['translate' + axis + '(8px)', 'translate' + axis + '(0px)'],
          },
          { duration: 0.3, ease: 'easeOut' },
        )
      }
    },
    [axis, reduced],
  )
}
