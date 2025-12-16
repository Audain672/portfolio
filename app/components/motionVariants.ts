export const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, ease: 'easeOut', duration: 0.6 },
  }),
}

export const hoverPop = {
  rest: { scale: 1, boxShadow: '0 6px 18px rgba(0,0,0,0.4)' },
  hover: { scale: 1.02, boxShadow: '0 20px 50px rgba(0,240,255,0.06)' },
}
