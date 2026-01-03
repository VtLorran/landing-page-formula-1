import CardNav from "./CardNav";
import logo from "../../assets/pngwing.com.png";

const CardNavHeader = () => {
  const items = [
    {
      label: "Sobre",
      href: "#about",
      bgColor: "#0D0716",
      textColor: "#fff",
    },
    {
      label: "Programação",
      href: "#schedule",
      bgColor: "#170D27",
      textColor: "#fff",
    },
    {
      label: "Ingressos",
      href: "#tickets",
      bgColor: "#271E37",
      textColor: "#fff",
    },
  ];
  return (
    <CardNav
      logo={logo}
      logoAlt="Company Logo"
      items={items}
      baseColor="#fff"
      menuColor="#000"
      buttonBgColor="#111"
      buttonTextColor="#fff"
      ease="power3.out"
    />
  );
};

export default CardNavHeader;
