"use client";
import { useEffect, useState } from "react";
import {
  Table,
  Button,
  Modal,
  Form,
  Input,
  message,
  Popconfirm,
  Space,
  Layout,
  Divider,
  Spin,
} from "antd";

const { Header, Content } = Layout;

export default function CrudStudents() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form] = Form.useForm();

  const fetchStudents = async () => {
    setLoading(true);
    const res = await fetch("/api/students");
    const data = await res.json();
    setStudents(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleSubmit = async (values) => {
    setLoading(true);
    const method = editing ? "PUT" : "POST";
    const url = editing ? `/api/students/${editing.id}` : `/api/students`;

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });

    setLoading(false);

    if (res.ok) {
      message.success(editing ? "Updated!" : "Added!");
      form.resetFields();
      setModalOpen(false);
      setEditing(null);
      fetchStudents();
    } else {
      message.error("Failed");
    }
  };

  const handleDelete = async (id) => {
    setLoading(true);
    const res = await fetch(`/api/students/${id}`, { method: "DELETE" });
    setLoading(false);

    if (res.ok) {
      message.success("Deleted!");
      fetchStudents();
    } else {
      message.error("Faile.");
    }
  };

  const columns = [
    { title: "Name", dataIndex: "name", key: "name" },
    { title: "Major", dataIndex: "major", key: "major" },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Space>
          <Button
            type="default"
            onClick={() => {
              setEditing(record);
              form.setFieldsValue(record);
              setModalOpen(true);
            }}
          >
            Edit
          </Button>
          <Popconfirm
            title="Delete student?"
            okText="Yes"
            cancelText="No"
            onConfirm={() => handleDelete(record.id)}
          >
            <Button danger>Delete</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Layout>
      <Header style={{ backgroundColor: "black", color: "white" }}>
        <p style={{ fontSize: "28px", fontWeight: "bold" }}>ABBYYY</p>
      </Header>

      <Content style={{ padding: "50px",height:"100vh" }}>
        <h2 style={{ fontSize: "24px", fontWeight: "bold" }}>Students List</h2>
        <Divider />
        <Button
          type="primary"
          onClick={() => {
            form.resetFields();
            setEditing(null);
            setModalOpen(true);
          }}
        >
          + Add Student
        </Button>

        <Spin spinning={loading} tip="Loading...">
          <Table
            dataSource={students}
            columns={columns}
            rowKey="id"
            style={{ marginTop: 16 }}
          />
        </Spin>

        <Modal
          title={editing ? "Edit Student" : "Add Student"}
          open={modalOpen}
          onCancel={() => {
            setModalOpen(false);
            setEditing(null);
          }}
          onOk={() => form.submit()}
          okText="Save"
        >
          <Form form={form} layout="vertical" onFinish={handleSubmit}>
            <Form.Item
              name="name"
              label="Name"
              rules={[{ required: true, message: "Please enter student name" }]}
            >
              <Input />
            </Form.Item>
            <Form.Item
              name="major"
              label="Major"
              rules={[{ required: true, message: "Please enter student major" }]}
            >
              <Input />
            </Form.Item>
          </Form>
        </Modal>
      </Content>
    </Layout>
  );
}