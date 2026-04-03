import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import GoBackBtn from "../assets/goback.png";
import useGuestBookStore from "../store/useGuestBookStore";
import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  Typography,
  Box,
  Stack,
  Divider,
} from "@mui/material";

const ContactList = () => {
  const { guestBook } = useGuestBookStore();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const filterName = guestBook.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()),
  );

  const goContactForm = (e) => {
    e.preventDefault();
    navigate("/");
  };
  return (
    <div>
      <div className="guest-card">
        <div className="guest-back">
          <motion.button
            type="button"
            className="submitBtn"
            onClick={goContactForm}
            whileHover={{
              scale: 1.1,
              transition: { duration: 0.2 },
            }}
            whileTap={{ scale: 0.9 }}
          >
            <img
              src={GoBackBtn}
              alt="go to guestbook"
              style={{ width: "100px", height: "auto" }}
            />
          </motion.button>
        </div>

        {/* message box */}

        <div className="guest-list">
          <input
            className="search-input"
            type="text"
            placeholder="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {filterName.map((item) => (
            <div className="guest-box" key={item.id}>
              <div className="guest-info">
                <h2>{item.name}</h2>
                <span>{item.phone}</span>
                <div />
              </div>
              <div className="guest-message">{item.message}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ContactList;
