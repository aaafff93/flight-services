import c from './ServiceCard.module.scss'
import {Button} from '../shared/Button/Button.tsx';
import clsx from 'clsx';
import {priceFormatter} from '../../utils/helpers.ts';
import type {ServiceCardProps} from '../../types/types.ts';

export const ServiceCard = ({
                                title,
                                price,
                                className,
                                buttonText = 'Добавить',
                                isSelected,
                                onAction
                            }: ServiceCardProps) => {

    const formattedPrice = priceFormatter.format(price);
    return (
        <div className={clsx(c.card, className)}>
            <p className={c.title}>{title}</p>
            <p className={c.price}>{formattedPrice}</p>
            {onAction && (
                <Button
                    className={c.button}
                    text={buttonText}
                    disabled={isSelected}
                    onClick={onAction}
                />
            )}
        </div>
    );
};
