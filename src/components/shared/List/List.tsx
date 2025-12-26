import clsx from 'clsx';
import type {HasId, ListProps} from '../../../types/types.ts';

export const List = <T extends HasId>({
                                          items,
                                          renderItem,
                                          className
                                      }: ListProps<T>) => {
    return (
        <div className={clsx(className)}>
            {items.map((item) => (
                <div key={item.id}>
                    {renderItem(item)}
                </div>
            ))}
        </div>
    );
};