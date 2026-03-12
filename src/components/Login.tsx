import { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };
  return (
    <div>
      <form>
        <input type="email" onChange={handleEmailChange} value={email} />
      </form>
    </div>
  );
}

/**
 * React.EventType<ElementType>
 *
 * input change	React.ChangeEvent<HTMLInputElement>
 * button click	React.MouseEvent<HTMLButtonElement>
 * form submit	React.FormEvent<HTMLFormElement>
 **/
