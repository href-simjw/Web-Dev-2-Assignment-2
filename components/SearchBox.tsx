"use client"

interface sbProp {
    value: string;
    onChange: (text: string) => void;
}

const SearchBox = ({value, onChange}: sbProp) => {
    return (
        <div>
            <label htmlFor="search" className="block text-sm font-semibold text-slate-700 mb-1">
                Search
            </label>
            <input type="text"
                id="search"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="First or last name..."
                className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500" 
                />
        </div>
    );
};

export default SearchBox;