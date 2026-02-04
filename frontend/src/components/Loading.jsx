export default function Loading({ size = 'md', text = 'Loading...' }) {
    const sizeClasses = {
        sm: 'h-8 w-8',
        md: 'h-12 w-12',
        lg: 'h-16 w-16'
    };

    return (
        <div className="flex flex-col items-center justify-center gap-4">
            <div className={`animate-spin rounded-full border-4 border-t-transparent border-blue-600 ${sizeClasses[size]}`}></div>
            {text && <p className="text-gray-600">{text}</p>}
        </div>
    );
}