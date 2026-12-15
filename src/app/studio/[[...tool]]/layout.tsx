export default function StudioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="fixed inset-0 z-[9999] h-screen w-screen overflow-hidden bg-white text-zinc-900">
      {children}
    </div>
  );
}
