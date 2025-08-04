export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-slate-400 mb-4">
            &copy; {currentYear} Vignatha Royal. All rights reserved.
          </p>
          <p className="text-slate-500 text-sm">
            Built with passion for electronics and communication engineering
          </p>
        </div>
      </div>
    </footer>
  );
}
