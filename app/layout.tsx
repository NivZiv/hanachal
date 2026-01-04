import "./globals.css";
import { Heebo } from "next/font/google";

const heebo = Heebo({
  subsets: ["hebrew", "latin"],
  weight: ["400", "500", "700", "800", "900"],
  display: "swap",
});

export const metadata = {
  title: process.env.SITE_NAME ?? "eBay HaNachal - אבי הנחל",
  description:
    "דיבורי סבא ישראל רבי ישראל בער אודסר – שמחה, אור וחיזוק. נ נח נחמ נחמן מאומן.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="he" dir="rtl">
      <body className={`${heebo.className} min-h-screen antialiased`}>
        {children}
      </body>
    </html>
  );
}
