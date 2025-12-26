import c from './Button.module.scss'
import clsx from 'clsx';
import type {ButtonProps} from '../../../types/types.ts';

export const Button = ({
                           text,
                           className,
                           ...props
                       }: ButtonProps) => {
    return (
        <button
            className={clsx(c.button, className)}
            {...props}
        >
            {text}
        </button>
    );
};