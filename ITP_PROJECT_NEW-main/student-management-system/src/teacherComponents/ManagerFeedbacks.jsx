import React, { useState, useEffect } from "react";
import FeedbackController from "../services/feedbackController";
import { Button, Row, Table, Rate, InputNumber } from "antd";
import jsPDF from "jspdf";
import "jspdf-autotable";
import logo from "../assets/logo.jpg";

const ManagerFeedbacks = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [filteredFeedbacks, setFilteredFeedbacks] = useState([]);
  const [filterValue, setFilterValue] = useState(null);

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const fetchFeedbacks = async () => {
    try {
      const fetchedFeedbacks = await FeedbackController.getAllFeedbacks();
      setFeedbacks(fetchedFeedbacks);
      setFilteredFeedbacks(fetchedFeedbacks);
    } catch (error) {
      console.error("Error fetching feedbacks:", error);
    }
  };

  const columns = [
    {
      title: "Teacher's Name",
      dataIndex: "teacherName",
      key: "teacherName",
      render: (_, record) => record.teacher?.username,
    },
    {
      title: "Feedback",
      dataIndex: "content",
      key: "content",
    },
    {
      title: "Rating",
      dataIndex: "rating",
      key: "rating",
      render: (_, record) => <Rate disabled defaultValue={record.rating} />,
    },
  ];

  const onFilterChange = (value) => {
    setFilterValue(value);
    if (value) {
      const filtered = feedbacks.filter((feedback) => feedback.rating === value);
      setFilteredFeedbacks(filtered);
    } else {
      setFilteredFeedbacks(feedbacks);
    }
  };

  const generatePdf = () => {
    const doc = new jsPDF();
  
    // Add image
    const imgData = logo; // Assuming 'logo' is your image data
    const imgWidth = 50; // Adjust image width as needed
    const imgHeight = 20; // Adjust image height as needed
    const imgX = (doc.internal.pageSize.getWidth() - imgWidth) / 2; // Center image horizontally
    const imgY = 10; // Adjust Y position as needed
    doc.addImage(imgData, "JPG", imgX, imgY, imgWidth, imgHeight);
  
    // Add header "Zenith Education Center"
    const headerX = (doc.internal.pageSize.getWidth() - doc.getStringUnitWidth("Zenith Education Center") * doc.internal.getFontSize()) / 2;
    doc.text("Zenith Education Center", headerX + 55, imgY + imgHeight + 10); // Adjust Y position as needed
  
    // Add header "Feedbacks Reports of Teachers"
    const header2X = (doc.internal.pageSize.getWidth() - doc.getStringUnitWidth("Feedbacks Reports of Teachers") * doc.internal.getFontSize()) / 2;
    doc.text("Feedbacks Reports of Teachers", header2X + 72, imgY + imgHeight + 20); // Adjust Y position as needed
  
    // Generate table
    const feedbackData = filteredFeedbacks.map((feedback, index) => [
      index + 1,
      feedback.teacher.username,
      feedback.content,
      feedback.rating, // Include rating in the feedback data
    ]);
  
    // Add table
    doc.autoTable({
      startY: imgY + imgHeight + 30, // Adjust Y position to move the table downwards
      head: [['Index', 'Teacher', 'Content', 'Rating(Stars)']],
      body: feedbackData,
    });
  
    doc.save("feedbacks.pdf");
  };
  

  return (
    <div>
      <Row justify={"space-between"}>
        <h1>Manager Feedbacks</h1>
        <div style={{ display: "flex", alignItems: "center" }}>
          <InputNumber
             style={{ width: 120, marginRight: 16 }} // Adjust width as needed
             min={1}
             max={5}
             placeholder="Filter by Rating"
             onChange={onFilterChange}
             value={filterValue}
          />
          <Button
            onClick={() => {
              generatePdf();
            }}
          >
            Generate Pdf
          </Button>
        </div>
      </Row>
      <Table dataSource={filteredFeedbacks} columns={columns} rowKey="_id" />
    </div>
  );
};

export default ManagerFeedbacks;
