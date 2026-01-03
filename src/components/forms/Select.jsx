function Select({ label, options }) {
  return (
    <div className="flex flex-col gap-1">
      {label && <label className="font-medium text-sm">{label}</label>}

      <select className="p-3 rounded-lg border border-gray-300 focus:outline-none ">
        <option>Selecione</option>

        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}

export default Select;
