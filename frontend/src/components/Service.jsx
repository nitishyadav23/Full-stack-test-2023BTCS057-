import { FaCode, FaLaptopCode, FaUsers, FaBook } from "react-icons/fa";

const services = [
  {
    id: 1,
    title: "Web Development",
    description:
      "We design and develop responsive and modern websites using React.js and latest web technologies.",
    icon: <FaCode size={40} className="text-blue-500" />,
  },
  {
    id: 2,
    title: "Project Collaboration",
    description:
      "Our batch works together on innovative projects, encouraging teamwork and skill growth.",
    icon: <FaUsers size={40} className="text-green-500" />,
  },
  {
    id: 3,
    title: "Study Support",
    description:
      "We help each other with study resources, notes, and doubt clearing sessions.",
    icon: <FaBook size={40} className="text-purple-500" />,
  },
  {
    id: 4,
    title: "Tech Workshops",
    description:
      "We organize hands-on workshops on trending technologies to stay ahead in the tech world.",
    icon: <FaLaptopCode size={40} className="text-orange-500" />,
  },
];

const Service = () => {
  return (
    <section className="py-12 bg-gray-100">
      <div className="max-w-6xl mx-auto px-6">
        
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-10 bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 text-transparent bg-clip-text">Our Services</h2>
          <p className="text-gray-600 mt-2">
            Explore what our batch offers in learning and collaboration
          </p>
        </div>

        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-xl transition"
            >
              <div className="flex justify-center mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {service.title}
              </h3>
              <p className="text-gray-600 text-sm">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Service;
