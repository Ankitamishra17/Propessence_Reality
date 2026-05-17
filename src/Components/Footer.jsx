import logo from "../assets/logo.png";
import footer from "../assets/footer.png";
import { MdOutlineEmail } from "react-icons/md";
import { FaMobileScreenButton } from "react-icons/fa6";
import { FaLocationArrow } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-black text-gray-400 pt-12 pb-6 px-6 mt-16">
      <div className="max-w-7xl mx-auto grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
       
        <div>
          <img src={logo} alt="logo" className="mb-4 h-[70px]" />

          <div className="space-y-3 text-sm">
            <div className="flex gap-2 items-start">
              <FaLocationArrow className="mt-1 text-gray-600" />
              <div>
                <p className="text-white font-medium">
                  PROPESSENCE REALTY PVT. LTD.
                </p>
                <p>Noida, 201301</p>
              </div>
            </div>

            <div className="flex gap-2 items-center">
              <FaMobileScreenButton className="text-gray-600" />
              <p>+91 9625968399</p>
            </div>

            <div className="flex gap-2 items-center">
              <MdOutlineEmail className="text-gray-500" />
              <p>propessencerealty@gmail.com</p>
            </div>
          </div>
        </div>

      
        <div>
          <h3 className="text-white font-semibold mb-4">RECENT POSTS</h3>

          <div className="flex gap-3">
            <img
              src={footer}
              alt="post"
              className="w-16 h-16 object-cover rounded"
            />
            <div>
              <p className="text-sm text-white hover:text-yellow-600 cursor-pointer">
                5 Mistakes First-Time Property Investors Must Avoid
              </p>
              <p className="text-xs text-gray-500 mt-1">April 4, 2026</p>
            </div>
          </div>
        </div>

       
        <div>
          <h3 className="text-white font-semibold mb-4">QUICK LINKS</h3>

          <ul className="space-y-2 text-sm">
            <li className="hover:text-yellow-600 cursor-pointer">Home</li>
            <li className="hover:text-yellow-600 cursor-pointer">Services</li>
            <li className="hover:text-yellow-600 cursor-pointer">About Us</li>
          </ul>
        </div>

      
        <div>
          <h3 className="text-white font-semibold mb-4">USEFUL LINKS</h3>

          <ul className="space-y-2 text-sm">
            <li className="hover:text-yellow-600 cursor-pointer">
              Our Projects
            </li>
            <li className="hover:text-yellow-600 cursor-pointer">Blog</li>
            <li className="hover:text-yellow-600 cursor-pointer">Contact Us</li>
          </ul>
        </div>

     
        <div>
          <h3 className="text-white font-semibold mb-4">FOOTER MENU</h3>

          <ul className="space-y-2 text-sm">
            <li className="hover:text-yellow-600 cursor-pointer">Instagram</li>
            <li className="hover:text-yellow-600 cursor-pointer">Facebook</li>
            <li className="hover:text-yellow-600 cursor-pointer">YouTube</li>
          </ul>
        </div>
      </div>

      
      <div className="border-t border-gray-700 mt-10 pt-4 text-center text-sm text-gray-500">
        Copyright @ 2026 PROPESSENCE REALTY PVT. LTD.
      </div>
    </footer>
  );
}
