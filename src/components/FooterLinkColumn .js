const FooterLinkColumn = ({ title, links }) => {
    return (
        <div className="w-full sm:w-1/2 md:w-1/4 lg:w-1/5 mb-8 md:mb-0 px-4">
            <h4 className="text-lg font-semibold text-white mb-5">{title}</h4>
            <ul>
                {links.map((link, index) => (
                    <li key={index} className="mb-2">
                        <a href="#" className="text-gray-400 hover:text-white transition duration-200 text-sm">
                            {link}
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default FooterLinkColumn;