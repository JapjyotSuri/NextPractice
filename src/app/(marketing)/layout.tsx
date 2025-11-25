export default function MarketingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
        <header className="bg-black-500 p-5">
          <h1>Demo</h1>
        </header>
        {children}
        <footer className="bg-red-500 p-1">
          <h1>Footer</h1>
        </footer>
    </>
  );
}
