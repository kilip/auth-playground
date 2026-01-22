import { useState } from "react";
import { Form } from "react-router";

export default function LoginForm() {
  const [email, setEmail] = useState("me@itstoni.com");
  const [password, setPassword] = useState("password");
  return (
    <Form>
      <div>
        <div>
          <label>Email</label>
        </div>
      </div>
    </Form>
  );
}
