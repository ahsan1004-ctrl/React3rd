import React, { useState } from "react";
import { Table, Button, Space, Typography, message } from "antd";
import Title from "antd/es/skeleton/Title";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [isLoading , setIsLoading] = useState(false)
  const navigate = useNavigate();
  const userName = (JSON.parse(localStorage.getItem("user"))).fullName;
  const handleLogedOut = () => {
    setIsLoading(true)
    setTimeout(()=>{
      localStorage.removeItem("user")
      navigate("/auth/login")
      setIsLoading(false)
      message.success("User Successfuly Loget Out")
   },2000)

  }
  return (
    <div>
      {/* Bootstrap Navbar with Logout */}
      <nav className="navbar navbar-light bg-light px-4 border-bottom">
        <span className="navbar-brand mb-0 h1">Dashboard</span>
        <Space>
          <Typography.Text className="p-0 m-0 fs-larger"  >
            {[userName]}
          </Typography.Text>
          <Button loading={isLoading} type="primary" danger onClick={handleLogedOut}>
            Logout
          </Button>
        </Space>
      </nav>

      {/* Main Content */}
      <div className="container mt-4">
        <Table
          pagination={false}
          dataSource={[
            { key: "1", task: "Update System", priority: "High" },
            { key: "2", task: "Backup Data", priority: "Low" },
          ]}
          columns={[
            { title: "Task", dataIndex: "task" },
            { title: "Priority", dataIndex: "priority" },
          ]}
        />
      </div>
    </div>
  );
};

export default Dashboard;