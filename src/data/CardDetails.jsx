import { BsBook } from "react-icons/bs";
import { CiGlobe } from "react-icons/ci";
import { FaGraduationCap } from "react-icons/fa";
import { MdNoteAdd, MdSupportAgent } from "react-icons/md";
import { PiAirplaneTiltLight } from "react-icons/pi";

const details = [
    {
        icon:<FaGraduationCap  size={30}/>,
        bgcolor:"bg-orange-200",
        text:"text-orange-500",
        heading:"Study Abroad programs",
        paragraph:"Explore study opportunities in USA, UK, Canada, Australia, Germany and more. We help you find the perfect program matching your career goals."
    },
    {
        icon:<CiGlobe  size={30} />,
        text:"text-purple-500",
        bgcolor:"bg-purple-200",
        heading:"University Selection",
        paragraph:"University SelectionGet personalized university recommendations based on your profile, budget, and preferences. Access our network of 500+ partner institutions."

    },
    {
        icon:<MdNoteAdd size={30}/>,
        text:"text-green-500",
        bgcolor:"bg-green-200",
        heading:"Admission Assistance",
        paragraph:"Complete support for application process including SOP writing, LOR guidance, document verification, and interview preparation."

    },
    {
        icon:<BsBook size={30}/>,
        text:"text-pink-500",
        bgcolor:"bg-pink-200",
        heading:"Scholarship Guidance",
        paragraph:"Discover and apply for scholarships, grants, and financial aid opportunities. We help you reduce the cost of your education abroad."

    },
    {
        icon: <PiAirplaneTiltLight size={30} />
,
        text:"text-olive-500",
        bgcolor:"bg-olive-200",
        heading:"Visa Counseling",
        paragraph:"Expert guidance for student visa applications with high success rates. Complete assistance with documentation and interview preparation."

    },
    {
        icon:<MdSupportAgent size={30}/>
,
        text:"text-blue-500",
        bgcolor:"bg-blue-200",
        heading:"Pre-Departure Support",
        paragraph:"Comprehensive pre-departure sessions covering accommodation, culture, travel arrangements, and settling in your destination country."

    },
    
]


export default details;