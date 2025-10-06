function Footer() {
  return (
    <footer className="bg-white shadow-inner py-4 px-4 fixed bottom-0 left-0 w-full">
      <div className="container mx-auto text-center text-gray-600 text-sm">
        © {new Date().getFullYear()} Tour & Travels. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;