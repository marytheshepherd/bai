export const THEME = {
  // Page backgrounds
  editorBg:    "#fcfbe1",   // writing page background
  landingBg:   "#fcfbe1",   // landing page background

  // Note cards (landing list)
  cardBg:      "#fcfbe1",
  cardBorder:  "#B8C4A0",

  // New-note dashed card 
  newNoteBorder:       "#B8C4A0",
  newNoteHoverBg:      "#e8ede0",
  newNoteHoverBorder:  "#7A9468",

  // Hover controls (font toggle, etc.)
  controlBorder:   "#C8C0A8",
  controlActiveBg: "#D8D0BC",

  // Bubble toolbar
  bubbleBg:     "#FFFFFF",
  bubbleBorder: "#E7E5E4",
  bubbleShadow: "0 4px 20px rgba(0,0,0,0.08)",
} as const;

export const DARK_THEME = {
  editorBg:    "#1A1A18",
  landingBg:   "#1A1A18",
  cardBg:      "#232320",
  cardBorder:  "#3A4A34",
  newNoteBorder:      "#3A4A34",
  newNoteHoverBg:     "#2A2E26",
  newNoteHoverBorder: "#5A7A50",
  controlBorder:   "#3A3830",
  controlActiveBg: "#2E2C28",
  bubbleBg:     "#2A2A28",
  bubbleBorder: "#3A3830",
  bubbleShadow: "0 4px 20px rgba(0,0,0,0.3)",
} as const;