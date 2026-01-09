import "./globals.css";

export const metadata = {
  title: "Next.js Tailwind Boilerplate",
  description: "Pixel perfect Figma setup",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-background text-text">
        {children}
      </body>
    </html>
  );
}
