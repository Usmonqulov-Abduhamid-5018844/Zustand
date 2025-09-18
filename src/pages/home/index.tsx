import { memo, useEffect } from "react";
import type { FormProps } from "antd";
import { Button, Form, Input } from "antd";
import { useUsers } from "../../lib/usersSlike";

type FieldType = {
  full_name: string;
  phone: string;
  email: string;
  password: string;
};

const Home = () => {
  const { addUsers, editingUsers, setEditingUser, updateUser } = useUsers();

  const [form] = Form.useForm<FieldType>();

  const onFinish: FormProps<FieldType>["onFinish"] = (values) => {
    if (editingUsers) {
      updateUser({ ...values, id: editingUsers.id });
      setEditingUser(null);
    } else {
      addUsers(values);
    }
    form.resetFields();
  };

  useEffect(() => {
    if (editingUsers) {
      form.setFieldsValue(editingUsers);
    }
  }, [editingUsers, form]);

  const onFinishFailed: FormProps<FieldType>["onFinishFailed"] = (
    errorInfo
  ) => {
    console.log("Failed:", errorInfo);
  };

  return (
    <div className="container  mx-auto justify-center flex mt-20">
      <Form
        form={form}
        className="w-[500px] border  rounded-2xl border-gray-300 bg-gray-50 shadow-2xl"
        name="basic"
        labelCol={{ span: 8 }}
        wrapperCol={{ span: 16 }}
        style={{ maxWidth: 600, padding: 40 }}
        initialValues={{ remember: true }}
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
        autoComplete="off"
      >
        <Form.Item<FieldType>
          label="full_name"
          name="full_name"
          rules={[{ required: true, message: "Please input your full_name!" }]}
        >
          <Input />
        </Form.Item>
        <Form.Item<FieldType>
          label="phone"
          name="phone"
          rules={[{ required: true, message: "Please input your phone!" }]}
        >
          <Input />
        </Form.Item>
        <Form.Item<FieldType>
          label="email"
          name="email"
          rules={[{ required: true, message: "Please input your email!" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item<FieldType>
          label="Password"
          name="password"
          rules={[{ required: true, message: "Please input your password!" }]}
        >
          <Input.Password />
        </Form.Item>

        <Form.Item label={null}>
          <Button type="primary" htmlType="submit">
            {editingUsers ? "Update" : "Submit"}
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default memo(Home);
