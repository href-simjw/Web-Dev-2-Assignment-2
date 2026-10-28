// footer
const Footer = () => {
  return (
    <footer className="bg-white border-t border-slate-200 py-8 mt-16 text-slate-600 text-sm">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
        {/* Contact Info */}
        <div>
          <p className="font-bold text-slate-900">New Generation High School</p>
          <p className="mt-1">123 Education Way NW, Calgary, AB T2M 2Y7</p>
        </div>

        {/* Communication Links */}
        <div className="space-y-1">
          <p>Phone: (403) 555-0199</p>
          <p>Email: admin@newgenhigh.ca</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;