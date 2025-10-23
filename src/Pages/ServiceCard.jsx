import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useNavigate } from "react-router-dom";

const ServiceCard = ({ service }) => {
  const navigate = useNavigate();

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
  };

  const handleOrder = () => {
    const whatsappUrl = `https://wa.me/${service.phone.replace(
      /[^0-9]/g,
      ""
    )}?text=Hi! I'm interested in ordering a cake from ${service.name}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div
      style={{
        border: "1px solid #e5e7eb",
        borderRadius: 12,
        overflow: "hidden",
        background: "#fff",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        cursor: "pointer",
      }}
    >
      {/* Carousel */}
      <Slider {...settings} onClick={() => navigate(`/cakes/${service.id}`)}>
        {service.images.map((img, idx) => (
          <img
            key={idx}
            src={img}
            alt={`${service.name} ${idx + 1}`}
            style={{ width: "100%", height: 200, objectFit: "cover" }}
          />
        ))}
      </Slider>

      <div style={{ padding: 16 }}>
        <h3 style={{ margin: "0 0 8px", fontSize: 18, fontWeight: 600 }}>
          {service.name}
        </h3>
        <div style={{ display: "flex", alignItems: "center", marginBottom: 8 }}>
          <FaStar style={{ color: "#fbbf24", marginRight: 4 }} />
          <span style={{ fontSize: 14, color: "#555" }}>{service.rating}</span>
          <span style={{ margin: "0 8px", color: "#ccc" }}>•</span>
          <span style={{ fontSize: 14, color: "#555" }}>
            {service.location}
          </span>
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

        {/* Order Now Button */}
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
          }}
        >
          Order Now on WhatsApp
        </button>
      </div>
    </div>
  );
};
