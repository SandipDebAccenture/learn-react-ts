const url: string = "https://www.google.com";
console.log(url);

function convertCurrency(amount: number, currency: string): string {
  return `${amount} ${currency}`;
}
console.log(convertCurrency(100, "in"));

// Not popular - for array function
const TextFormatter: React.FC<{ text: string }> = ({ text }) => {
  const updatedText = text.toUpperCase();
  return <p>{updatedText}</p>;
};

interface DataProps {
  message: string;
  code: number;
}
type Text = "Submit" | "Pending";
type ButtonProps = {
  styles: React.CSSProperties; // for css ts types
  text: Text;
  data: DataProps;
  handleSubmit: () => void;
};

// namespace react
type ButtonPropsNew = React.ComponentProps<"button"> & {
  variant?: "Primary" | "secondary";
};

function NewButton({ onClick }: ButtonPropsNew) {
  return <button onClick={onClick}>Click</button>;
}

export default function Button({
  styles,
  text,
  handleSubmit,
  ...rest
}: ButtonProps) {
  return (
    <>
      <button style={styles} onClick={handleSubmit} {...rest}>
        <TextFormatter text={text} />
      </button>
      <NewButton />
    </>
  );
}
