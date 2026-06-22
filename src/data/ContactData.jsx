import { FaLocationDot, FaWhatsapp } from "react-icons/fa6";
import { IoCallOutline, IoLocationOutline } from "react-icons/io5";
import { MdOutlineEmail } from "react-icons/md";

const ContactData = [
  {
    icon: <IoLocationOutline size={40} />
,
    title: "Visit Us",
    text: "Visit us at our office for personalized guidance.",
    value: "Traffic Chowk, Biratnagar",
    bg: "bg-[#f1f4f8]",
    color: "text-gray-800",
  },
  {
    icon: <MdOutlineEmail size={40}/>,
    title: "Email Us",
    text: "Visit us at our office for personalized guidance.",
    value: "info@oneplus.com",
    bg: "bg-[#faf3f0]",
    color: "text-[#f69c78]",
  },
  {
    icon: <IoCallOutline size={40}/>,
    title: "Call Us",
    text: "Call us to speak directly with our experts.",
    value: "021-567844",
    bg: "bg-[#f5f7ef]",
    color: "text-[#c1c66d]",
  },
  {
    icon: <FaWhatsapp size={40}/>,
    title: "WhatsApp",
    text: "Get quick response for urgent queries",
    value: "Chat Now on WhatsApp",
    bg: "bg-[#f0f7f1]",
    color: "text-[#66bd5e]",
  },
];

export default ContactData;
