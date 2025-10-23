// import React from "react";
// import { FaStar } from "react-icons/fa";
// import Slider from "react-slick";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import { useNavigate } from "react-router-dom";

// // ✅ Export cakes array for CakeDetails page
// export const cakes = [
//   {
//     id: 1,
//     name: "Sweet Delights Bakery",
//     rating: 4.9,
//     price: "₹2,000",
//     location: "Hyderabad",
//     images: ["/images/c1.jpg", "/images/c2.jpeg", "images/c3.jpg"],
//     phone: "+919876544321",
//   },
//   {
//     id: 2,
//     name: "Cake Avenue",
//     rating: 4.8,
//     price: "₹1,800",
//     location: "Bangalore",
//     images: ["images/c2.jpeg", "images/c2b.jpg", "images/c2c.jpg"],
//     phone: "+918765433210",
//   },
//   {
//     id: 3,
//     name: "Sugar Bliss",
//     rating: 4.7,
//     price: "₹2,200",
//     location: "Chennai",
//     images: ["images/c3.jpg", "images/c3b.jpg"],
//     phone: "+919123477654",
//   },
//   {
//     id: 4,
//     name: "The Cake Studio",
//     rating: 4.6,
//     price: "₹2,500",
//     location: "Delhi",
//     images: ["images/c4.webp", "images/c4b.jpg"],
//     phone: "+919345622109",
//   },
// ];

// const ServiceCard = ({ service }) => {
//   const navigate = useNavigate();

//   const settings = {
//     dots: true,
//     infinite: true,
//     speed: 400,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     arrows: false,
//   };

//   // ✅ WhatsApp redirect
//   const handleOrder = (e) => {
//     e.stopPropagation(); // prevent navigating to details
//     const whatsappUrl = `https://wa.me/${service.phone.replace(
//       /[^0-9]/g,
//       ""
//     )}?text=Hi! I'm interested in ordering a cake from ${service.name}`;
//     window.open(whatsappUrl, "_blank");
//   };

//   return (
//     <div
//       onClick={() => navigate(`/cakes/${service.id}`)}
//       style={{
//         border: "1px solid #e5e7eb",
//         borderRadius: 12,
//         overflow: "hidden",
//         background: "#fff",
//         boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
//         cursor: "pointer",
//       }}
//     >
//       {/* ✅ Image Carousel */}
//       <Slider {...settings}>
//         {service.images.map((img, idx) => (
//           <img
//             key={idx}
//             src={img}
//             alt={`${service.name} ${idx + 1}`}
//             style={{ width: "100%", height: 200, objectFit: "cover" }}
//           />
//         ))}
//       </Slider>

//       {/* ✅ Cake Info */}
//       <div style={{ padding: 16 }}>
//         <h3 style={{ margin: "0 0 8px", fontSize: 18, fontWeight: 600 }}>
//           {service.name}
//         </h3>
//         <div style={{ display: "flex", alignItems: "center", marginBottom: 8 }}>
//           <FaStar style={{ color: "#fbbf24", marginRight: 4 }} />
//           <span style={{ fontSize: 14, color: "#555" }}>{service.rating}</span>
//           <span style={{ margin: "0 8px", color: "#ccc" }}>•</span>
//           <span style={{ fontSize: 14, color: "#555" }}>
//             {service.location}
//           </span>
//         </div>

//         <div
//           style={{
//             fontSize: 16,
//             fontWeight: 600,
//             color: "#059669",
//             marginBottom: 12,
//           }}
//         >
//           {service.price}
//         </div>

//         {/* ✅ WhatsApp Button */}
//         <button
//           onClick={handleOrder}
//           style={{
//             width: "100%",
//             background: "#25D366",
//             color: "white",
//             border: "none",
//             borderRadius: 8,
//             padding: "10px 0",
//             fontSize: 15,
//             fontWeight: 600,
//             cursor: "pointer",
//             transition: "0.3s",
//           }}
//           onMouseEnter={(e) =>
//             (e.currentTarget.style.background = "#22c55e")
//           }
//           onMouseLeave={(e) =>
//             (e.currentTarget.style.background = "#25D366")
//           }
//         >
//           Order Now on WhatsApp
//         </button>
//       </div>
//     </div>
//   );
// };

// const Cakes = () => {
//   return (
//     <div className="cakes-page" style={{ padding: "40px 24px" }}>
//       <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 8 }}>
//         🍰 Delicious Cakes
//       </h1>
//       <p style={{ color: "#6b7280", marginBottom: 32 }}>
//         Order customized cakes for your special occasions — contact directly to
//         discuss your design and flavor preferences.
//       </p>

//       <div
//         style={{
//           display: "grid",
//           gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
//           gap: 20,
//         }}
//       >
//         {cakes.map((service) => (
//           <ServiceCard key={service.id} service={service} />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Cakes;



// import React from "react";
// import { FaStar, FaChevronLeft, FaChevronRight } from "react-icons/fa";
// import Slider from "react-slick";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import { useNavigate } from "react-router-dom";

// // ✅ Export cakes array for CakeDetails page
// export const cakes = [
//   {
//     id: 1,
//     name: "Sweet Delights Bakery",
//     rating: 4.9,
//     price: "₹2,000",
//     location: "Hyderabad",
//     images: ["/images/c1.jpg", "/images/c2.jpeg", "/images/c3.jpg"],
//     phone: "+919876544321",
//   },
//   {
//     id: 2,
//     name: "Cake Avenue",
//     rating: 4.8,
//     price: "₹1,800",
//     location: "Bangalore",
//     images: ["images/c2.jpeg", "images/c2b.jpg", "images/c2c.jpg"],
//     phone: "+918765433210",
//   },
//   {
//     id: 3,
//     name: "Sugar Bliss",
//     rating: 4.7,
//     price: "₹2,200",
//     location: "Chennai",
//     images: ["images/c3.jpg", "images/c3b.jpg"],
//     phone: "+919123477654",
//   },
//   {
//     id: 4,
//     name: "The Cake Studio",
//     rating: 4.6,
//     price: "₹2,500",
//     location: "Delhi",
//     images: ["images/c4.webp", "images/c4b.jpg"],
//     phone: "+919345622109",
//   },
// ];

// const ServiceCard = ({ service }) => {
//   const navigate = useNavigate();

//   // 🔹 Custom arrow components
//   const NextArrow = ({ onClick }) => (
//     <div
//       onClick={(e) => {
//         e.stopPropagation(); // Prevent redirect
//         onClick();
//       }}
//       style={{
//         position: "absolute",
//         top: "50%",
//         right: 8,
//         transform: "translateY(-50%)",
//         background: "rgba(0,0,0,0.5)",
//         color: "#fff",
//         borderRadius: "50%",
//         width: 30,
//         height: 30,
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "center",
//         cursor: "pointer",
//         zIndex: 2,
//         transition: "0.3s",
//       }}
//       onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(0,0,0,0.8)")}
//       onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(0,0,0,0.5)")}
//     >
//       <FaChevronRight size={14} />
//     </div>
//   );

//   const PrevArrow = ({ onClick }) => (
//     <div
//       onClick={(e) => {
//         e.stopPropagation(); // Prevent redirect
//         onClick();
//       }}
//       style={{
//         position: "absolute",
//         top: "50%",
//         left: 8,
//         transform: "translateY(-50%)",
//         background: "rgba(0,0,0,0.5)",
//         color: "#fff",
//         borderRadius: "50%",
//         width: 30,
//         height: 30,
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "center",
//         cursor: "pointer",
//         zIndex: 2,
//         transition: "0.3s",
//       }}
//       onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(0,0,0,0.8)")}
//       onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(0,0,0,0.5)")}
//     >
//       <FaChevronLeft size={14} />
//     </div>
//   );

//   // ✅ Slider settings
//   const settings = {
//     dots: true,
//     infinite: true,
//     speed: 400,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     nextArrow: <NextArrow />,
//     prevArrow: <PrevArrow />,
//     appendDots: (dots) => (
//       <div
//         onClick={(e) => e.stopPropagation()} // prevent card click on dot
//         style={{ bottom: -10 }}
//       >
//         <ul style={{ margin: "0px" }}>{dots}</ul>
//       </div>
//     ),
//   };

//   // ✅ WhatsApp redirect
//   const handleOrder = (e) => {
//     e.stopPropagation(); // prevent navigating to details
//     const whatsappUrl = `https://wa.me/${service.phone.replace(
//       /[^0-9]/g,
//       ""
//     )}?text=Hi! I'm interested in ordering a cake from ${service.name}`;
//     window.open(whatsappUrl, "_blank");
//   };

//   return (
//     <div
//       onClick={() => navigate(`/cakes/${service.id}`)}
//       style={{
//         border: "1px solid #e5e7eb",
//         borderRadius: 12,
//         overflow: "hidden",
//         background: "#fff",
//         boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
//         cursor: "pointer",
//         position: "relative",
//       }}
//     >
//       {/* 🖼️ Image Carousel */}
//       <div onClick={(e) => e.stopPropagation()} style={{ position: "relative" }}>
//         <Slider {...settings}>
//           {service.images.map((img, idx) => (
//             <img
//               key={idx}
//               src={img}
//               alt={`${service.name} ${idx + 1}`}
//               style={{
//                 width: "100%",
//                 height: 200,
//                 objectFit: "cover",
//                 userSelect: "none",
//               }}
//             />
//           ))}
//         </Slider>
//       </div>

//       {/* 🍰 Cake Info */}
//       <div style={{ padding: 16 }}>
//         <h3 style={{ margin: "0 0 8px", fontSize: 18, fontWeight: 600 }}>
//           {service.name}
//         </h3>
//         <div style={{ display: "flex", alignItems: "center", marginBottom: 8 }}>
//           <FaStar style={{ color: "#fbbf24", marginRight: 4 }} />
//           <span style={{ fontSize: 14, color: "#555" }}>{service.rating}</span>
//           <span style={{ margin: "0 8px", color: "#ccc" }}>•</span>
//           <span style={{ fontSize: 14, color: "#555" }}>
//             {service.location}
//           </span>
//         </div>

//         <div
//           style={{
//             fontSize: 16,
//             fontWeight: 600,
//             color: "#059669",
//             marginBottom: 12,
//           }}
//         >
//           {service.price}
//         </div>

//         {/* 💬 WhatsApp Button */}
//         <button
//           onClick={handleOrder}
//           style={{
//             width: "100%",
//             background: "#25D366",
//             color: "white",
//             border: "none",
//             borderRadius: 8,
//             padding: "10px 0",
//             fontSize: 15,
//             fontWeight: 600,
//             cursor: "pointer",
//             transition: "0.3s",
//           }}
//           onMouseEnter={(e) =>
//             (e.currentTarget.style.background = "#22c55e")
//           }
//           onMouseLeave={(e) =>
//             (e.currentTarget.style.background = "#25D366")
//           }
//         >
//           Order Now on WhatsApp
//         </button>
//       </div>
//     </div>
//   );
// };

// const Cakes = () => {
//   return (
//     <div className="cakes-page" style={{ padding: "40px 24px" }}>
//       <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 8 }}>
//         🍰 Delicious Cakes
//       </h1>
//       <p style={{ color: "#6b7280", marginBottom: 32 }}>
//         Order customized cakes for your special occasions — contact directly to
//         discuss your design and flavor preferences.
//       </p>

//       <div
//         style={{
//           display: "grid",
//           gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
//           gap: 20,
//         }}
//       >
//         {cakes.map((service) => (
//           <ServiceCard key={service.id} service={service} />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Cakes;



import React from "react";
import { FaStar } from "react-icons/fa";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useNavigate } from "react-router-dom";

export const cakes = [
  {
    id: 1,
    name: "Sweet Delights Bakery",
    rating: 4.9,
    price: "₹2,000",
    location: "Hyderabad",
    images: ["/images/c1.jpg", "/images/c2.jpeg", "/images/c3.jpg"],
    phone: "+919876544321",
  },
  {
    id: 2,
    name: "Cake Avenue",
    rating: 4.8,
    price: "₹1,800",
    location: "Bangalore",
    images: ["/images/cake1.jpg", "/images/cake2.jpg", "/images/cake3.webp"],
    phone: "+918765433210",
  },
  {
    id: 3,
    name: "Sugar Bliss",
    rating: 4.7,
    price: "₹2,200",
    location: "Chennai",
    images: ["/images/cake4.jpg", "/images/cake5.jpg", "/images/c1.jpg"],
    phone: "+919123477654",
  },
  {
    id: 4,
    name: "The Cake Studio",
    rating: 4.6,
    price: "₹2,500",
    location: "Delhi",
    images: ["/images/c3.jpg", "/images/c2.jpeg", "/images/c3.jpg"],
    phone: "+919345622109",
  },
];

const ServiceCard = ({ service }) => {
  const navigate = useNavigate();

  const settings = {
    dots: true,
    infinite: true,
    speed: 400,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true, // ✅ added arrows
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
  };

  const handleOrder = (e) => {
    e.stopPropagation();
    const whatsappUrl = `https://wa.me/${service.phone.replace(
      /[^0-9]/g,
      ""
    )}?text=Hi! I'm interested in ordering a cake from ${service.name}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div
      onClick={() => navigate(`/cakes/${service.id}`)}
      style={{
        border: "1px solid #e5e7eb",
        borderRadius: 12,
        overflow: "hidden",
        background: "#fff",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        cursor: "pointer",
      }}
    >
      {/* ✅ Image Carousel */}
      <div onClick={(e) => e.stopPropagation()}>
        <Slider {...settings}>
          {service.images.map((img, idx) => (
            <div key={idx}>
              <img
                src={img}
                alt={`${service.name} ${idx + 1}`}
                style={{
                  width: "100%",
                  height: "220px", // ✅ fixed height
                  objectFit: "cover", // ✅ ensures consistent size even for big images
                  objectPosition: "center",
                  display: "block",
                }}
              />
            </div>
          ))}
        </Slider>
      </div>

      <div style={{ padding: 16 }}>
        <h3 style={{ margin: "0 0 8px", fontSize: 18, fontWeight: 600 }}>
          {service.name}
        </h3>
        <div style={{ display: "flex", alignItems: "center", marginBottom: 8 }}>
          <FaStar style={{ color: "#fbbf24", marginRight: 4 }} />
          <span style={{ fontSize: 14, color: "#555" }}>{service.rating}</span>
          <span style={{ margin: "0 8px", color: "#ccc" }}>•</span>
          <span style={{ fontSize: 14, color: "#555" }}>{service.location}</span>
        </div>

        <div
          style={{
            fontSize: 16,
            fontWeight: 600,
            color: "#059669",
            marginBottom: 12,
          }}
        >
          {service.price}
        </div>

        <button
          onClick={handleOrder}
          style={{
            width: "100%",
            background: "#25D366",
            color: "white",
            border: "none",
            borderRadius: 8,
            padding: "10px 0",
            fontSize: 15,
            fontWeight: 600,
            cursor: "pointer",
            transition: "0.3s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "#22c55e")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "#25D366")}
        >
          Order Now 
        </button>
      </div>
    </div>
  );
};

// ✅ Custom Arrows for Carousel
const SampleNextArrow = (props) => {
  const { className, style, onClick } = props;
  return (
    <div
      className={className}
      style={{
        ...style,
        display: "block",
        right: 10,
        zIndex: 2,
        background: "rgba(0,0,0,0.4)",
        borderRadius: "50%",
      }}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
    />
  );
};

const SamplePrevArrow = (props) => {
  const { className, style, onClick } = props;
  return (
    <div
      className={className}
      style={{
        ...style,
        display: "block",
        left: 10,
        zIndex: 2,
        background: "rgba(0,0,0,0.4)",
        borderRadius: "50%",
      }}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
    />
  );
};

const Cakes = () => {
  return (
    <div className="cakes-page" style={{ padding: "40px 24px" }}>
      <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 8 }}>
        🍰 Delicious Cakes
      </h1>
      <p style={{ color: "#6b7280", marginBottom: 32 }}>
        Order customized cakes for your special occasions — contact directly to
        discuss your design and flavor preferences.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: 20,
        }}
      >
        {cakes.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </div>
  );
};

export default Cakes;
