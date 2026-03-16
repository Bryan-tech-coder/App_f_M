import "./globals.css";

export const metadata = {
  title: "Car Deal Finder",
  description: "Find underpriced cars instantly"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
