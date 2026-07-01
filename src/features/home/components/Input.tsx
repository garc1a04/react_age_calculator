interface InputProps {
    label: string;
    placeholder: string;
    type: string;
    name: string;
    value: string;
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
    className?: string;
}

function Input({ label, placeholder, type, name, value, onChange, className }: InputProps) {
    return (
        <div className={`main__input-group ${className}`}>
            <p className="text-[18px] tracking-[3.5px] font-poppins font-[700] text-[#716f6f] my-2">
                {label}
            </p>

            <input
                type={type}
                id={name}
                name={name}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                className="text-[32px] font-poppins font-bold block border p-5 w-43 h-19 border-gray-300 rounded-lg placeholder:text-[32px] focus:ring-indigo-500 focus:border-indigo-500"
            />
        </div>
    )
}

export default Input