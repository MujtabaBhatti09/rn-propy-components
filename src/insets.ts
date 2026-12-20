/** Safe-area insets if react-native-safe-area-context is installed, else zeros (optional peer). */
let hook: (() => { top: number; bottom: number; left: number; right: number }) | null = null;
try { hook = require('react-native-safe-area-context').useSafeAreaInsets; } catch { hook = null; }
const zero = { top: 0, bottom: 0, left: 0, right: 0 };
export const useInsets = () => (hook ? hook() : zero);
