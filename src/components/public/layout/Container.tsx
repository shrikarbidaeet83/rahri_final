interface ContainerProps {
    children: React.ReactNode;
    className?: string;
    maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
}

export const Container: React.FC<ContainerProps> = ({
    children,
    className,
    maxWidth = 'lg',
}) => {
    const maxWidthClass = `container-${maxWidth}`;

    return (
        <div className={`container ${maxWidthClass} ${className || ''}`}>
            {children}
        </div>
    );
};
