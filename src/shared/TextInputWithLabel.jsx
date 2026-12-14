function TextInputWithLabel({
  elementId,
  labelText,
  value,
  onChange,
  ref,
  maxLength,
}) {
  return (
    <>
      <label htmlFor={elementId}>{labelText}</label>
      <input
        type="text"
        id={elementId}
        ref={ref}
        value={value}
        onChange={onChange}
        maxLength={maxLength}
      />
    </>
  );
}

export default TextInputWithLabel;