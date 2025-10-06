// Used for social media, WhatsApp, Mail, and Phone icons
const SocialIcon = ({ icon, label, link, children }) => {
  const isContact = label;

  return (
    <a
      href={link || "#"}
      aria-label={label || "Social link"}
      className={`
        ${
          isContact
            ? "flex items-start text-white hover:text-gray-300 mb-4"
            : "text-white hover:text-gray-300 text-lg mr-4"
        }
      `}
    >
      <div
        className={`
        ${isContact ? "text-green-500 text-xl mr-3 mt-1" : "text-base"}
      `}
      >
        {icon}
      </div>
      {children}
    </a>
  );
};

export default SocialIcon;
