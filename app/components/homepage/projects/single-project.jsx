
import Image from "next/image";
import Link from "next/link";
import { FaCode, FaPlay } from "react-icons/fa";
import placeholder from "/public/png/placeholder.png";

const SingleProject = ({ project }) => {
  const {
    name,
    description,
    tags = [],
    code,
    demo,
    image,
  } = project;

  const imageSource = image?.src || placeholder;

  return (
    <div className="group w-full h-fit flex flex-col items-center justify-center relative cursor-text overflow-hidden px-3 md:px-8 py-[1.4rem] bg-[linear-gradient(90deg,#281e57_0%,#201435_100%)] shadow-2xl rounded-lg border border-[#1a1443]">
      <div className="absolute left-0 top-0 flex justify-center opacity-40">
        <svg
          width="1170"
          height="403"
          viewBox="0 0 1170 403"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M0 56.5H1170V57.3H0Z" fill="white" fillOpacity="0.3" />
          <path d="M410.4 0.9H411.2V402.5H410.4Z" fill="white" fillOpacity="0.3" />
          <path d="M841.8 0.9H842.6V402.5H841.8Z" fill="white" fillOpacity="0.3" />
          <path d="M1014.4 0.9H1015.2V402.5H1014.4Z" fill="white" fillOpacity="0.3" />
          <path d="M928.1 0.9H928.9V402.5H928.1Z" fill="white" fillOpacity="0.3" />
          <path d="M1100.6 0.9H1101.5V402.5H1100.6Z" fill="white" fillOpacity="0.3" />
          <path d="M0 142.8H1170V143.6H0Z" fill="white" fillOpacity="0.3" />
          <path d="M324.1 0.9H324.9V402.5H324.1Z" fill="white" fillOpacity="0.3" />
          <path d="M755.5 0.9H756.3V402.5H755.5Z" fill="white" fillOpacity="0.3" />
          <path d="M0 229.1H1170V229.9H0Z" fill="white" fillOpacity="0.3" />
          <path d="M237.8 0.9H238.7V402.5H237.8Z" fill="white" fillOpacity="0.3" />
          <path d="M669.2 0.9H670.1V402.5H669.2Z" fill="white" fillOpacity="0.3" />
          <path d="M0 315.4H1170V316.2H0Z" fill="white" fillOpacity="0.3" />
          <path d="M151.5 0.9H152.4V402.5H151.5Z" fill="white" fillOpacity="0.3" />
          <path d="M582.9 0.9H583.8V402.5H582.9Z" fill="white" fillOpacity="0.3" />
          <path d="M0 401.6H1170V402.5H0Z" fill="white" fillOpacity="0.3" />
          <path d="M65.3 0.9H66.1V402.5H65.3Z" fill="white" fillOpacity="0.3" />
          <path d="M496.7 0.9H497.5V402.5H496.7Z" fill="white" fillOpacity="0.3" />
          <rect x="152.382" y="57.3506" width="85.4536" height="85.4429" fill="white" fillOpacity="0.15" />
          <rect x="238.665" y="143.631" width="85.575" height="84.9928" fill="white" fillOpacity="0.1" />
          <rect x="842.615" y="57.3506" width="85.4597" height="85.4453" fill="white" fillOpacity="0.15" />
        </svg>
      </div>

      <div className="flex flex-col items-center justify-between w-full h-full">
        <h2 className="text-[#EFF3F4] not-italic font-semibold text-[1.525rem] leading-[110%] text-center capitalize">
          {name}
        </h2>

        <div className="p-6">
          <Image
            src={imageSource}
            alt={`${name} project preview`}
            width={1080}
            height={720}
            sizes="(max-width: 768px) 90vw, 320px"
            className="w-80 h-64 object-cover transition-opacity duration-[0.7s] delay-[0.3s] rounded-lg group-hover:opacity-0"
            style={{ width: "320px", height: "256px" }}
          />
        </div>

        <div className="flex items-center justify-between w-full">
          {demo ? (
            <Link
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${name} live demo`}
              className="flex justify-center items-center w-10 h-10 rounded-full border-2 border-[#EFF3F4] text-[#EFF3F4] transition-all duration-300 hover:bg-[#231d4b] hover:text-violet-600 hover:border-[#0F0C41] hover:scale-110 decoration-clone cursor-pointer no-underline delay-[0.3s]"
            >
              <FaPlay />
            </Link>
          ) : (
            <span className="w-10 h-10" />
          )}

          {code && (
            <Link
              href={code}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${name} source code`}
              className="flex justify-center items-center w-10 h-10 rounded-full border-2 border-[#EFF3F4] text-[#EFF3F4] transition-all duration-300 hover:bg-[#231d4b] hover:text-violet-600 hover:border-[#0F0C41] hover:scale-110 cursor-pointer no-underline delay-[0.3s] group-hover:translate-x-[-140px]"
            >
              <FaCode />
            </Link>
          )}
        </div>
      </div>

      <p className="absolute w-[90%] md:w-[85%] md:min-h-[150px] translate-x-[-110%] transition-transform duration-[0.9s] p-6 leading-[110%] rounded-[0_20px_20px_0] left-0 top-0 bg-[#0f0b24] text-[#EFF3F4] translate-y-[25%] md:translate-y-[50%] group-hover:translate-x-[-2%] text-xs md:text-sm">
        {description}
      </p>

      <div className="group-hover:translate-x-0 absolute w-[140px] text-[0.8rem] flex justify-center gap-2 flex-col translate-x-full transition-transform duration-[0.5s] delay-[0.3s] p-[0.825rem] rounded-[10px_0_0_10px] right-0 bottom-4 bg-[#0f0b24] text-[#EFF3F4]">
        {tags.map((tag, id) => (
          <span className="font-medium break-words text-xs" key={id}>
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};

export default SingleProject;
