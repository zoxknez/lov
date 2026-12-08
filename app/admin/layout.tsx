import '@/app/globals.css';

export const metadata = {
  title: 'Admin - Kaimanawa Trophy Safaris',
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-black font-sans text-white">
        {children}
      </body>
    </html>
  );
}
