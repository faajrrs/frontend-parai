import React from "react";
import InfoIcon from "@mui/icons-material/Info";
import { Link } from 'react-router-dom';

const RiwayatButton = () => {
  return (
    <Link
    to="/detailpesanan"
    role="button"
      className="
        bg-[#118C4F]
        text-white
        font-bold
        rounded-[12px]
        px-3
        py-2
        text-base
        select-none
        hover:bg-[#0d7a45]
        focus:outline-none
        focus:ring-2
        focus:ring-[#0d7a45]
        focus:ring-opacity-50
        transition ease-in-out duration-300
        flex items-center justify-center gap-2
        no-underline transform hover:scale-105
      "
      type="button"
    >
      <InfoIcon sx={{ fontSize: "1.25rem" }} />
      Detail
    </Link>
  );
};

export default RiwayatButton;
