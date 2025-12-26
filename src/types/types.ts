import type {ButtonHTMLAttributes, ReactNode} from 'react';

export interface Service {
    id: number;
    name: string;
    price: number;
}

export interface ServiceCardProps {
    title: string,
    price: number,
    className?: string,
    buttonText?: string,
    isSelected?: boolean,
    onAction?: () => void
}

export interface ServiceListProps {
    services: Service[],
    selectedServices: Service[],
    className?: string,
    onAction: (service: Service) => void
}

export interface ServiceTotalProps {
    services: Service[];
    onRemove: (service: Service) => void;
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    text: string;
}

export interface InfoBlockProps {
    text: string;
}

export interface ListProps<T> {
    items: T[];
    renderItem: (item: T) => ReactNode;
    className?: string;
}

export interface HasId {
    id: number;
}