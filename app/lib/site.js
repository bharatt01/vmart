// One place for store details. Edit these and the whole site updates.
export const site = {
  name: "Value Mart",
  shortName: "VMart",
  phone: "+91 8447071001", // country code + number, with + and spaces
  whatsapp: "918447071001", // country code + number, no + or spaces
  address: "Faridabad, India",
  mapQuery: "Value Mart Faridabad, India", // what Google Maps should search for
  open: 8, // opening hour, 24h clock
  close: 22, // closing hour, 24h clock
  hours: "Open daily, 8:00 am to 10:00 pm",
  nav: [
    { label: "Home", href: "/" },
    { label: "Categories", href: "/categories" },
    // { label: "Offers", href: "/offers" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
};

// 7 -> "7 am", 22 -> "10 pm"
export const hourLabel = (h) => `${h % 12 === 0 ? 12 : h % 12} ${h < 12 ? "am" : "pm"}`;
