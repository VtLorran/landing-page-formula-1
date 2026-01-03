function Input({label, type="text", placeholder}) {
    return (
        <div className="flex flex-col gap-1">
            {label && (
                <label className="text-sm font-medium">
                    {label}
                </label>
            )}

            <input
             type={type}
             placeholder={placeholder}
             className="p-3 rounded-lg border border-gray-300 focus:outline-none " 
             />
        </div>
    )
}

export default Input;
