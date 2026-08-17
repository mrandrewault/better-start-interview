import "./globals.css";

export const metadata = {
  title: "The Better Start Interview",
  description: "A friendly interview that turns your curiosities into a joyful daily reader."
};

export default function RootLayout({children}) {
  return <html lang="en"><body>{children}</body></html>;
}
