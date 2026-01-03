function Form({ children, onSubmit }) {
  return (
    <form
      onSubmit={onSubmit}
      className="bg-white rounded-2xl p-6 grid gap-6 mt-6"
    >
      {children}
    </form>
  );
}

export default Form;
