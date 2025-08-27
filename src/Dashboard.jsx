import React, { useState } from "react";
import { FaEnvelope, FaChevronDown, FaChevronUp } from "react-icons/fa";
import Icon from '@ant-design/icons';
import { SpotifyOutlined} from '@ant-design/icons';
const Dashboard = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const menuItems = [
    {
      title: "Students",
      subItems: ["StudentRegistration", "StudentList"],
    },
    {
      title: "Teachers",
      subItems: ["TeacherRegistration", "TeacherList"],
    },
    {
      title: "Subjects",
      subItems: ["AddSubject", "SubjectList"],
    },
    {
      title: "Syllabus",
      subItems: ["AddSyllabus", "SyllabusList"],
    },
    {
      title: "School",
      subItems: ["AddSchool", "SchoolList"],
    },
    {
      title: "Class",
      subItems: ["AddClass", "ClassList"],
    },
  ];

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
  <>
  <div style={{height:"70px", width:"auto", backgroundColor:"green", color:"white", alignContent:"center", paddingLeft:"45px",
    fontSize:"30px"
  }}><SpotifyOutlined />Learning Managememnt System</div>
    <div style={{ width: "250px", padding: "10px", paddingTop:"40px",fontSize:"25px" }}>
      {menuItems.map((menu, index) => (
        <div key={index}>
          {/* Parent Item */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              cursor: "pointer",
              padding: "19px 18px",
              color: "green",
              fontWeight: "500",
            }}
            onClick={() => handleToggle(index)}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <FaEnvelope />
              {menu.title}
            </div>
            {openIndex === index ? <FaChevronUp /> : <FaChevronDown />}
          </div>

          {/* Submenu Items */}
          {openIndex === index && (
            <div style={{ marginLeft: "40px", marginTop: "5px" }}>
              {menu.subItems.map((sub, subIndex) => (
                <div
                  key={subIndex}
                  style={{
                    padding: "6px 0",
                    color: "green",
                    cursor: "pointer",
                  }}
                >
                  {sub}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}

<h1>hahaha</h1>


    </div>
    </>
  );
};

export default Dashboard;
