import type { HTMLAttributes } from "react";
import { Button, Wrapper } from "../../atoms";
import { Field } from "../../molecules";

interface Props extends HTMLAttributes<HTMLFormElement> {
  onForgotPasswordClick: () => void;
}

export default function Loginform({ onForgotPasswordClick, ...props }: Props) {
  return (
    <Wrapper>
      <form {...props}>
        <Field label="Your email" placeholder="myname@email.com" id="email"/>
        <Field label="Your password" placeholder="********" type="password" id="password" />

        <div className="flex justify-between">
            <Button varient="secondary" type="button" onClick={onForgotPasswordClick}>Forgot password?</Button>
            <Button varient="regular" type="submit">Sign in</Button>
        </div>
      </form>
    </Wrapper>
  );
}
