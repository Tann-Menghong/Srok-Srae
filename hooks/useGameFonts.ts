import { useFonts } from "expo-font";
import {
  Battambang_400Regular,
  Battambang_700Bold,
} from "@expo-google-fonts/battambang";
import {
  NotoSansKhmer_400Regular,
  NotoSansKhmer_700Bold,
} from "@expo-google-fonts/noto-sans-khmer";

export function useGameFonts(): boolean {
  const [loaded] = useFonts({
    Battambang_400Regular,
    Battambang_700Bold,
    NotoSansKhmer_400Regular,
    NotoSansKhmer_700Bold,
  });
  return loaded;
}
