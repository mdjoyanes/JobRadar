function Button({
    children,
    variant = "primary",
    className = "",
    ...props
}) {
    const styles = {
        primary:
            "bg-blue-600 hover:bg-blue-500 text-white",

        secondary:
            "border border-zinc-700 hover:border-zinc-500 bg-zinc-900 text-white",
    };

    return (
        <button
            className={`
                rounded-xl
                px-6
                py-3
                font-medium
                transition-all
                duration-300
                ${styles[variant]}
                ${className}
            `}
            {...props}
        >
            {children}
        </button>
    );
}

export default Button;