
function Footer() {
  return (
    <footer className="relative border-t border-[#353951] bg-[#0d1224] text-white">
      <div className="mx-auto px-6 sm:px-12 lg:max-w-[70rem] xl:max-w-[76rem] 2xl:max-w-[92rem] py-6 lg:py-10">
        <div className="flex justify-center">
          <div className="absolute top-0 h-[1px] w-1/2 bg-gradient-to-r from-transparent via-violet-500 to-transparent"></div>
        </div>

        <div className="flex justify-center text-center">
          <p className="text-sm">
            © {new Date().getFullYear()} Uma Maheshwari Kandula. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
