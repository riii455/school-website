import { Variants } from 'framer-motion'

// Antigravity Animation Variants
export const antigravityVariants: Variants = {
  hidden: {
    y: 100,
    opacity: 0,
    rotateX: -15,
    scale: 0.9,
  },
  visible: {
    y: 0,
    opacity: 1,
    rotateX: 0,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94],
    }
  },
  exit: {
    y: -100,
    opacity: 0,
    rotateX: 15,
    scale: 0.9,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94],
    }
  }
}

// Float Up Animation (like balloons)
export const floatUpVariants: Variants = {
  hidden: {
    y: 150,
    opacity: 0,
    scale: 0.8,
  },
  visible: (i: number = 0) => ({
    y: 0,
    opacity: 1,
    scale: 1,
    transition: {
      delay: i * 0.15,
      duration: 0.8,
      ease: [0.34, 1.56, 0.64, 1], // Spring-like ease
    }
  })
}

// 3D Card Flip
export const flip3DVariants: Variants = {
  hidden: {
    rotateY: 90,
    opacity: 0,
    scale: 0.8,
  },
  visible: {
    rotateY: 0,
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    }
  },
  hover: {
    rotateY: 5,
    rotateX: 5,
    scale: 1.05,
    transition: {
      duration: 0.3,
    }
  }
}

// Orbit Animation
export const orbitVariants: Variants = {
  animate: {
    rotate: 360,
    transition: {
      duration: 20,
      repeat: Infinity,
      ease: "linear",
    }
  }
}

// Staggered Container
export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    }
  }
}

// Fade In
export const fadeInVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    }
  }
}

// Scale In
export const scaleInVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.34, 1.56, 0.64, 1],
    }
  }
}

// Slide from sides
export const slideFromLeftVariants: Variants = {
  hidden: {
    x: -100,
    opacity: 0,
    rotateY: 15,
  },
  visible: {
    x: 0,
    opacity: 1,
    rotateY: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94],
    }
  }
}

export const slideFromRightVariants: Variants = {
  hidden: {
    x: 100,
    opacity: 0,
    rotateY: -15,
  },
  visible: {
    x: 0,
    opacity: 1,
    rotateY: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94],
    }
  }
}

// Counter Animation Helper
export const counterVariants = (from: number, to: number): Variants => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.5,
    }
  }
})

// Parallax offsets for different layers
export const parallaxSpeeds = {
  slow: 0.2,
  medium: 0.5,
  fast: 0.8,
  fastest: 1.2,
}

// Floating animation for decorative elements
export const floatingVariants: Variants = {
  animate: {
    y: [-10, 10, -10],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut",
    }
  }
}

// Glow pulse effect
export const glowPulseVariants: Variants = {
  animate: {
    boxShadow: [
      "0 0 20px rgba(16, 185, 129, 0.3)",
      "0 0 40px rgba(16, 185, 129, 0.5)",
      "0 0 20px rgba(16, 185, 129, 0.3)",
    ],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut",
    }
  }
}
