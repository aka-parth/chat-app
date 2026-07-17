const Input = ({
  label,
  id,
  type,
  placeholder,
  required = false,
  value,
  onChange,
}) => {
  return (
    <div>
      <label
        htmlFor={id}
        className="block mb-2 font-medium"
      >
        {label}
      </label>

      <input
        id={id}
        type={type}
        placeholder={placeholder}
        required={required}
        value={value}
        onChange = {onChange}
        className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
};

export default Input;