import c from './ServiceList.module.scss'
import {ServiceCard} from '../ServiceCard/ServiceCard.tsx';
import type {Service, ServiceListProps} from '../../types/types.ts';
import {List} from '../shared/List/List.tsx';
import clsx from 'clsx';

export const ServiceList = ({
                                services,
                                selectedServices,
                                className,
                                onAction
                            }: ServiceListProps) => {
    return (
        <List
            className={clsx(c.grid, className)}
            items={services}
            renderItem={(service: Service) => {

                const isSelected = selectedServices.some(
                    (s) => s.id === service.id
                );

                return (
                    <ServiceCard
                        className={c.card}
                        title={service.name}
                        price={service.price}
                        isSelected={isSelected}
                        onAction={() => onAction(service)}
                    />
                )
            }
        }
        />
    );
};
