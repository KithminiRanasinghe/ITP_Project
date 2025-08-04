import React, { useState, useEffect } from "react";
import {
  Table,
  Button,
  Modal,
  Form,
  Input,
  Select,
  message,
  Popconfirm,
  Rate
} from "antd";
import axios from "axios";

const { Option } = Select;

const StudentFeedback = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [form] = Form.useForm();
  const [selectedFeedback, setSelectedFeedback] = useState(null);
  const baseUrl = "http://localhost:4000/api/teacher-feedbacks";
  const baseUrlUsers = "http://localhost:4000/api/users";

  useEffect(() => {
    fetchFeedbacks();
    fetchTeachers();
  }, []);

  const fetchFeedbacks = async () => {
    try {
      const data = await axios.get(baseUrl).then((result) => result.data);
      setFeedbacks(data);
    } catch (error) {
      console.error("Error fetching feedbacks:", error);
    }
  };

  const fetchTeachers = async () => {
    try {
      const data = await axios.get(baseUrlUsers).then((result) => result.data);
      const teachersData = data.filter(user => user.role === 'teacher');
      setTeachers(teachersData);
    } catch (error) {
      console.error("Error fetching teachers:", error);
    }
  };

  const handleAddFeedback = async (values) => {
    try {
      if (selectedFeedback) {
        await axios.put(`${baseUrl}/${selectedFeedback._id}`, values);
        message.success("Feedback updated successfully");
        setSelectedFeedback(null); // Clear selected feedback after update
      } else {
        await axios.post(baseUrl, values);
        message.success("Feedback added successfully");
      }
      setModalVisible(false);
      await fetchFeedbacks();
    } catch (error) {
      console.error("Error adding/editing feedback:", error);
      message.error("Failed to add/edit feedback");
    }
  };

  const handleDeleteFeedback = async (feedbackId) => {
    try {
      await axios.delete(`${baseUrl}/${feedbackId}`);
      await fetchFeedbacks();
      message.success("Feedback deleted successfully");
    } catch (error) {
      console.error("Error deleting feedback:", error);
      message.error("Failed to delete feedback");
    }
  };

  const handleEditFeedback = (record) => {
    setSelectedFeedback(record);
    form.setFieldsValue({
      teacher: record.teacher._id,
      content: record.content,
      rating: record.rating
    });
    setModalVisible(true);
  };

  const columns = [
    { title: "Content", dataIndex: "content", key: "content" },
    { title: "Date", dataIndex: "date", key: "date" },
    {
      title: "Rating",
      dataIndex: "rating",
      key: "rating",
      render: (rating, record) => (
        <Rate
          disabled={!selectedFeedback || selectedFeedback._id !== record._id}
          defaultValue={rating}
        />
      ),
    },
    {
      title: "Actions",
      dataIndex: "actions",
      key: "actions",
      render: (_, record) => (
        <span>
          <Button type="primary" onClick={() => handleEditFeedback(record)}>
            Edit
          </Button>
          <Popconfirm
            title="Are you sure you want to delete this feedback?"
            onConfirm={() => handleDeleteFeedback(record._id)}
            okText="Yes"
            cancelText="No"
          >
            <Button danger type="dashed" style={{ marginLeft: 8 }}>
              Delete
            </Button>
          </Popconfirm>
        </span>
      ),
    },
  ];

  return (
    <div style={{ minWidth: "90vw", marginTop: 16 }}>
      <Button
        type="primary"
        style={{ marginBottom: 16 }}
        onClick={() => {
          setSelectedFeedback(null);
          setModalVisible(true);
        }}
      >
        Add Feedback
      </Button>
      <Table dataSource={feedbacks} columns={columns} rowKey="_id" />

      <Modal
        title={selectedFeedback ? "Edit Feedback" : "Add Feedback"}
        visible={modalVisible}
        onCancel={() => {
          setModalVisible(false);
          form.resetFields();
        }}
        onOk={() => {
          form
            .validateFields()
            .then((values) => {
              form.resetFields();
              handleAddFeedback(values);
            })
            .catch((info) => {
              console.log("Validate Failed:", info);
            });
        }}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="teacher"
            label="Teacher"
            rules={[{ required: true, message: "Please select a teacher" }]}
          >
            <Select>
              {teachers.map((teacher) => (
                <Option key={teacher._id} value={teacher._id}>
                  {teacher?.username}
                </Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item
            name="content"
            label="Content"
            rules={[
              { required: true, message: "Please enter feedback content" },
            ]}
          >
            <Input.TextArea rows={4} />
          </Form.Item>
          <Form.Item
            name="rating"
            label="Rating"
            rules={[{ required: true, message: "Please rate the teacher" }]}
          >
            <Rate />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default StudentFeedback;
