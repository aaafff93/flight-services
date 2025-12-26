import c from './ServiceTotal.module.scss'
import {ServiceCard} from '../ServiceCard/ServiceCard.tsx';
import {Button} from '../shared/Button/Button.tsx';
import type {FormEvent} from 'react';
import {InfoBlock} from '../shared/InfoBlock/InfoBlock.tsx';
import {priceFormatter} from '../../utils/helpers.ts';
import type {ServiceTotalProps} from '../../types/types.ts';

export const ServiceTotal = ({
                                 services,
                                 onRemove
                             }: ServiceTotalProps) => {

    const total = services.reduce(
        (sum, service) => sum + service.price,
        0
    );

    const totalFormatted = priceFormatter.format(total);

    const hasServices = services.length > 0;

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        alert(JSON.stringify(services));
    }

    return (
        <form
            className={c.layout}
            onSubmit={handleSubmit}
        >
            <p className={c.title}>Итого</p>
            {hasServices ? (
                    <div className={c.total}>
                        <p className={c.text}>Сумма:</p>
                        <p className={c.text}>{totalFormatted}</p>
                    </div>
                ) :
                <InfoBlock text='Услуги не выбраны'/>
            }
            {services.map((service) => (
                <ServiceCard
                    className={c.card}
                    key={service.id}
                    title={service.name}
                    price={service.price}
                    buttonText='Удалить'
                    onAction={() => onRemove(service)}
                />
            ))}
            {hasServices && (
                <Button
                    type='submit'
                    text='Оформить заказ'/>
            )}
        </form>
    );
};
