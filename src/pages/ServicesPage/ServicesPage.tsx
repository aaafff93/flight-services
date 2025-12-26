import {ServiceList} from '../../components/ServiceList/ServiceList.tsx';
import {mockServices} from '../../data/mock/api.ts';
import c from './ServicesPage.module.scss'
import {ServiceTotal} from '../../components/ServiceTotal/ServiceTotal.tsx';
import {useState} from 'react';
import type {Service} from '../../types/types.ts';

export const ServicesPage = () => {

    const [selectedServices, setSelectedServices] = useState<Service[]>([]);

    const addService = (service: Service) => {
        setSelectedServices(prev => [...prev, service]);
    };

    const removeService = (service: Service) => {
        setSelectedServices(prev =>
            prev.filter(s => s.id !== service.id)
        );
    };

    return (
        <div className={c.layout}>
            <ServiceList
                services={mockServices}
                selectedServices={selectedServices}
                onAction={addService}
            />
            <ServiceTotal
                services={selectedServices}
                onRemove={removeService}
            />
        </div>
    );
};
