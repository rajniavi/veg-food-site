import "./globals.css";

export const metadata = {
  title: "Fresh Veg Store",
  description: "Simple vegetable website",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
