const colors = {
  // 🎧 PRIMARY BRAND (Muverse vibe)
  primary: '#7C5CFF', // ungu modern (branding utama)
  accent: '#00D1FF',  // biru neon (music/futuristic feel)

  // 🌑 BACKGROUND
  background: '#0D0D0F', // dark utama (lebih deep dari hitam biasa)
  card: '#1A1A1D',       // untuk card / player

  // 📝 TEXT
  textPrimary: '#FFFFFF',
  textSecondary: '#A0A0A0',
  textMuted: '#6D7D9A',

  // 🎛️ BASE COLORS (pakai opacity fleksibel)
  white: (opacity = 1) => `rgba(255,255,255,${opacity})`,
  black: (opacity = 1) => `rgba(0,0,0,${opacity})`,
  grey: (opacity = 1) => `rgba(109,125,154,${opacity})`,

  // 🌌 DARK MODE VARIANTS
  darkModeBlack: (opacity = 1) => `rgba(15,15,15,${opacity})`,
  darkModeBlue: (opacity = 1) => `rgba(124,92,255,${opacity})`, // ikut primary
};

export default colors;