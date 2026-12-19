import { Lora, Montserrat } from "next/font/google";

/** Sales-letter fonts: Montserrat for punchy headlines, Lora for long-form copy. Loaded only on the Mastery pages. */
export const montserrat = Montserrat({ subsets: ["latin"], weight: ["400", "600", "700", "800", "900"], variable: "--font-montserrat", display: "swap" });
export const lora = Lora({ subsets: ["latin"], weight: ["400", "500", "600", "700"], style: ["normal", "italic"], variable: "--font-lora", display: "swap" });
