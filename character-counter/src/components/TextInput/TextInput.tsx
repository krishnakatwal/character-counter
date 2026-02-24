// components/TextInput/TextInput.tsx

import type { TextInputProps } from "../../types";

function TextInput({
  onTextChange,
  placeholder = "Start typing...",
  initialValue = "",
}: TextInputProps) {
  return (
    <div className="w-full">
      <textarea
        className="w-full p-3 border rounded-lg "
        placeholder={placeholder}
        defaultValue={initialValue}
        onChange={(e) => onTextChange(e.target.value)}
        rows={6}
      />
    </div>
  );
}
export default TextInput;
