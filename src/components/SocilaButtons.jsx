export default function SocialButton({ icon, label, onClick }) {
    return (
        <button
            onClick={onClick}
            className="flex justify-center w-full items-center bg-white border border-gray-300 rounded-lg shadow-md max-w-xs px-6 py-2 
                 text-sm font-medium text-gray-800 hover:bg-gray-200 
                 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
        >
            <span className="h-6 w-6 mr-2">{icon}</span>
            <span>{label}</span>
        </button>
    );
}
