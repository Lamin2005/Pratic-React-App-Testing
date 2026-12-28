interface TextProp {
  text: string;
}

function ThemeTextcheck({ text = "Default Text" }: TextProp) {
  return <p data-testid="text">{text}</p>;
}

export default ThemeTextcheck;
