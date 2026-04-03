import React, { useState } from "react";
import Click from "../assets/click.png";
import Nine from "../assets/nine.png";
import SubmitBtn from "../assets/submit.png";
import GuestBtn from "../assets/guest.png";
import { TextField } from "@mui/material";
import TextareaAutosize from "@mui/material/TextareaAutosize";
import { useNavigate } from "react-router-dom";
import useGuestBookStore from "../store/useGuestBookStore";
import { motion } from "framer-motion";

const ContactForm = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  // 아이콘 토글
  const [showSecond, setShowSecond] = useState(false);

  // zustand 상태관리
  const { addContact } = useGuestBookStore();
  const navigate = useNavigate();
  const goGuestBook = (e) => {
    e.preventDefault();
    navigate("/guestbook");
  };

  const handleIconClick = () => {
    setShowSecond(true);
  };

  const handleSubmit = () => {
    //연락처 저장 장소 배열 phoneBook =[] => 상태관리에서 사용해서 보여줌
    if (!name.trim() || !phone.trim()) {
      alert("Please enter your Name and Phone number!");
      return;
    }
    // 연락처를 추가
    addContact(name, phone, message);
    navigate("/guestbook");
  };

  return (
    <div>
      <div className="card">
        {/* icon box */}
        <div className="icon-box">
          {!showSecond ? (
            <motion.div
              className="icon first-icon"
              whileHover={{ rotate: [0, -5, 5, -5, 0] }}
              transition={{ duration: 0.5, repeat: Infinity }}
              onClick={handleIconClick}
            >
              <img
                src={Click}
                alt="box"
                style={{ width: "90px", height: "90px" }}
              />
            </motion.div>
          ) : (
            <motion.div
              className="icon second-icon"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.8, 1], opacity: 1 }}
            >
              <img
                src={Nine}
                alt="9"
                style={{ width: "90px", height: "120px" }}
              />
            </motion.div>
          )}
        </div>
        {/* contact box */}
        <div className="contact-box">
          <form className="contact-form">
            <div className="form-info">
              <TextField
                label="Name"
                size="small"
                fullWidth
                sx={{ mb: 1.5 }}
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <TextField
                label="Phone"
                size="small"
                fullWidth
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
            <div className="form-radio">
              <label>Will you join?</label>
              {/* <div className="radio-group"></div> */}
              <label>
                <input type="radio" name="join" value="yes" />
                Yes
              </label>
              <label>
                <input type="radio" name="join" value="no" />
                No
              </label>
            </div>
            <div className="form-message">
              <TextareaAutosize
                aria-label="minimum height"
                minRows={3}
                maxRows={3}
                placeholder="Say Happy Birthday to Jiho!"
                fullWidth
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
              <div className="button-group">
                <motion.button
                  type="button"
                  className="submitBtn"
                  whileHover={{
                    scale: 1.1,
                    transition: { duration: 0.2 },
                  }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleSubmit}
                >
                  <img
                    src={SubmitBtn}
                    style={{ width: "100px", height: "auto" }}
                  />
                </motion.button>
                <motion.button
                  type="button"
                  className="submitBtn"
                  whileHover={{
                    scale: 1.1,
                    transition: { duration: 0.2 },
                  }}
                  whileTap={{ scale: 0.9 }}
                  onClick={goGuestBook}
                >
                  <img
                    src={GuestBtn}
                    alt="go to guestbook"
                    style={{ width: "100px", height: "auto" }}
                  />
                </motion.button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
