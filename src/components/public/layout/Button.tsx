interface ButtonProps {
    children: React.ReactNode;
    variant?: 'primary' | 'secondary' | 'text' | 'text-sm';
    onClick?: () => void;
    disabled?: boolean;
    type?: 'button' | 'submit' | 'reset';
    className?: string;
}

export const Button: React.FC<ButtonProps> = ({
    children,
    variant = 'primary',
    onClick,
    disabled,
    type = 'button',
    className,
}) => {
    return (
        <button
            type={type}
            className={`pub-btn pub-btn-${variant} ${className || ''}`}
            onClick={onClick}
            disabled={disabled}
        >
            {children}
        </button>
    );
};
